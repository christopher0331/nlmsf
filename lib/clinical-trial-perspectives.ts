import { etToUtc, normalizeEventDateString } from "@/lib/event-datetime";

/**
 * NLMSF Clinical Trial Perspectives — Patient/Family/Caregiver Discussion Series
 * was scheduled for December 3, 2026 and moved to December 1, 2026, 4:30 PM ET.
 *
 * The homepage listing is stored in the database (not in git). These helpers
 * keep every public read of that row on the new date, and production persists
 * the row so later reads match. A date an editor already set to something else
 * is left alone.
 */
export const CLINICAL_TRIAL_PERSPECTIVES_EVENT_ID = "cmwib7hcn000009l98qqfv4jn";
export const CLINICAL_TRIAL_PERSPECTIVES_TITLE =
  "NLMSF Clinical Trial Perspectives — Patient/Family/Caregiver Discussion Series";
export const CLINICAL_TRIAL_PERSPECTIVES_PREVIOUS_DATE = "2026-12-03";
export const CLINICAL_TRIAL_PERSPECTIVES_DATE = "2026-12-01";
export const CLINICAL_TRIAL_PERSPECTIVES_TIME = "16:30";
/** Two hours after the 4:30 PM ET start, matching the original hide window. */
export const CLINICAL_TRIAL_PERSPECTIVES_VISIBLE_UNTIL = new Date("2026-12-01T23:30:00.000Z");
export const CLINICAL_TRIAL_PERSPECTIVES_WHEN = "Tuesday, December 1 · 4:30 PM ET";
export const CLINICAL_TRIAL_PERSPECTIVES_AUDIENCE =
  "It's for sarcoma patients and families who are considering a clinical trial, are currently in one, or have completed one.";

const TITLE_PATTERN = /clinical trial perspectives/i;

type ScheduledEvent = {
  id: string;
  title: string;
  eventDate: string;
  eventTime: string;
  eventAt: Date;
};

function isThisSeries(event: { id: string; title: string }): boolean {
  if (event.id === CLINICAL_TRIAL_PERSPECTIVES_EVENT_ID) return true;
  if (event.title === CLINICAL_TRIAL_PERSPECTIVES_TITLE) return true;
  return TITLE_PATTERN.test(event.title) && /patient/i.test(event.title);
}

/** True only for the December 3, 2026 session that was moved. */
export function shouldRescheduleClinicalTrialPerspectives(event: {
  id: string;
  title: string;
  eventDate: string;
}): boolean {
  if (!isThisSeries(event)) return false;
  return normalizeEventDateString(event.eventDate) === CLINICAL_TRIAL_PERSPECTIVES_PREVIOUS_DATE;
}

export function withClinicalTrialPerspectivesSchedule<T extends ScheduledEvent>(event: T): T {
  if (!shouldRescheduleClinicalTrialPerspectives(event)) return event;
  return {
    ...event,
    eventDate: CLINICAL_TRIAL_PERSPECTIVES_DATE,
    eventTime: CLINICAL_TRIAL_PERSPECTIVES_TIME,
    eventAt: etToUtc(CLINICAL_TRIAL_PERSPECTIVES_DATE, CLINICAL_TRIAL_PERSPECTIVES_TIME),
  };
}

/**
 * Write the moved date on the production deploy only, using rows already
 * loaded for the response. Preview and production share one database, so a
 * preview must not update the live site early.
 */
export async function persistClinicalTrialPerspectivesSchedule(
  rows: Array<{ id: string; title: string; eventDate: string }>,
): Promise<void> {
  if (process.env.CONTEXT !== "production") return;
  const stale = rows.filter(shouldRescheduleClinicalTrialPerspectives);
  if (stale.length === 0) return;

  const { getPrisma } = await import("@/lib/prisma");
  const prisma = await getPrisma();
  await Promise.all(
    stale.map((event) =>
      prisma.event.update({
        where: { id: event.id },
        data: {
          eventDate: CLINICAL_TRIAL_PERSPECTIVES_DATE,
          eventTime: CLINICAL_TRIAL_PERSPECTIVES_TIME,
          eventAt: etToUtc(CLINICAL_TRIAL_PERSPECTIVES_DATE, CLINICAL_TRIAL_PERSPECTIVES_TIME),
        },
      }),
    ),
  );
}
