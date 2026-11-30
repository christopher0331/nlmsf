import type { Metadata } from "next";

/**
 * Giving Tuesday 2026 is Tuesday, December 1. NLMSF is in Denver, so the
 * campaign stays on /donate through the end of that calendar day in
 * America/Denver, then /donate returns to the year-round ways-to-give page.
 */
export const GIVING_TUESDAY_LAST_DAY = "2026-12-01";

/** Known-good FundraiseUp checkout. A full navigation (not a client Link) so the widget sees the query on load. */
export const DONATE_FORM_HREF = "/?form=DONATE";

/** URL printed on the Giving Tuesday flyer. QR codes encode this. */
export const DONATE_PAGE_URL = "https://nlmsf.org/donate";

const OG_IMAGE = {
  url: "https://nlmsf.org/images/giving-tuesday/giving-tuesday-2026.png",
  width: 1640,
  height: 924,
  alt: "Giving Tuesday. Join us this giving season as we give together. Save the date: Tuesday, December 1, 2026. To donate, visit NLMSF.org/donate. National Leiomyosarcoma Foundation.",
} as const;

const TITLE = "Giving Tuesday | National Leiomyosarcoma Foundation";
const DESCRIPTION =
  "Join us this giving season as we give together. Save the date: Tuesday, December 1, 2026. To donate, visit NLMSF.org/donate.";

export function denverDateKey(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function isGivingTuesdayWindow(now = new Date()): boolean {
  return denverDateKey(now) <= GIVING_TUESDAY_LAST_DAY;
}

export function givingTuesdayMetadata(path: "/giving-tuesday/" | "/donate/"): Metadata {
  const url = `https://nlmsf.org${path}`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url,
      type: "website",
      siteName: "National Leiomyosarcoma Foundation",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: [OG_IMAGE.url],
    },
  };
}
