/**
 * Clinical Trial Perspectives moved from December 3 to December 1, 2026, 4:30 PM ET.
 * December 1 is Eastern Standard Time (UTC-5), so the instant is 21:30 UTC
 * and the structured start instant matches 2026-12-01T16:30:00-05:00.
 */
import assert from "node:assert/strict";
import { formatEventDateLine, formatEventTimezoneTimesForDisplay } from "../lib/event-datetime";
import {
  CLINICAL_TRIAL_PERSPECTIVES_AUDIENCE,
  CLINICAL_TRIAL_PERSPECTIVES_DATE,
  CLINICAL_TRIAL_PERSPECTIVES_EVENT_ID,
  CLINICAL_TRIAL_PERSPECTIVES_PREVIOUS_DATE,
  CLINICAL_TRIAL_PERSPECTIVES_TIME,
  CLINICAL_TRIAL_PERSPECTIVES_TITLE,
  CLINICAL_TRIAL_PERSPECTIVES_VISIBLE_UNTIL,
  CLINICAL_TRIAL_PERSPECTIVES_WHEN,
  shouldRescheduleClinicalTrialPerspectives,
  withClinicalTrialPerspectivesSchedule,
} from "../lib/clinical-trial-perspectives";

const moved = withClinicalTrialPerspectivesSchedule({
  id: CLINICAL_TRIAL_PERSPECTIVES_EVENT_ID,
  title: CLINICAL_TRIAL_PERSPECTIVES_TITLE,
  eventDate: CLINICAL_TRIAL_PERSPECTIVES_PREVIOUS_DATE,
  eventTime: "16:30",
  eventAt: new Date("2026-12-03T21:30:00.000Z"),
  description: "Join patients, family members, and caregivers.",
  zoomLink: "https://example.com/zoom",
});

assert.equal(moved.eventDate, "2026-12-01");
assert.equal(moved.eventTime, "16:30");
assert.equal(moved.eventAt.toISOString(), "2026-12-01T21:30:00.000Z");
assert.equal(moved.eventAt.getTime(), Date.parse("2026-12-01T16:30:00-05:00"));
assert.equal(moved.description, "Join patients, family members, and caregivers.");
assert.equal(moved.zoomLink, "https://example.com/zoom");

assert.equal(formatEventDateLine(moved.eventDate), "Tuesday, December 1, 2026");
const display = formatEventTimezoneTimesForDisplay(moved.eventDate, moved.eventTime);
assert.equal(display.times.find((zone) => zone.code === "ET")?.time, "4:30 PM");
assert.equal(CLINICAL_TRIAL_PERSPECTIVES_WHEN, "Tuesday, December 1 · 4:30 PM ET");
assert.equal(CLINICAL_TRIAL_PERSPECTIVES_DATE, "2026-12-01");
assert.equal(CLINICAL_TRIAL_PERSPECTIVES_TIME, "16:30");
assert.equal(CLINICAL_TRIAL_PERSPECTIVES_VISIBLE_UNTIL.toISOString(), "2026-12-01T23:30:00.000Z");
assert.match(CLINICAL_TRIAL_PERSPECTIVES_AUDIENCE, /sarcoma patients and families/);

const byTitle = withClinicalTrialPerspectivesSchedule({
  id: "other-id",
  title: "Clinical Trial Perspectives for Patients and Families",
  eventDate: "2026-12-03",
  eventTime: "16:30",
  eventAt: new Date("2026-12-03T21:30:00.000Z"),
});
assert.equal(byTitle.eventDate, "2026-12-01");
assert.equal(byTitle.eventAt.toISOString(), "2026-12-01T21:30:00.000Z");

const alreadyMoved = withClinicalTrialPerspectivesSchedule({
  id: CLINICAL_TRIAL_PERSPECTIVES_EVENT_ID,
  title: CLINICAL_TRIAL_PERSPECTIVES_TITLE,
  eventDate: "2026-12-01",
  eventTime: "16:30",
  eventAt: new Date("2026-12-01T21:30:00.000Z"),
});
assert.equal(alreadyMoved.eventAt.toISOString(), "2026-12-01T21:30:00.000Z");
assert.equal(
  shouldRescheduleClinicalTrialPerspectives(alreadyMoved),
  false,
);

const editorMovedElsewhere = withClinicalTrialPerspectivesSchedule({
  id: CLINICAL_TRIAL_PERSPECTIVES_EVENT_ID,
  title: CLINICAL_TRIAL_PERSPECTIVES_TITLE,
  eventDate: "2026-12-08",
  eventTime: "15:00",
  eventAt: new Date("2026-12-08T20:00:00.000Z"),
});
assert.equal(editorMovedElsewhere.eventDate, "2026-12-08");
assert.equal(editorMovedElsewhere.eventTime, "15:00");

const otherEvent = withClinicalTrialPerspectivesSchedule({
  id: "cmtrmqy5g000009jrdzujon10",
  title: "Dr. Jenica Upshaw - Cardiotoxicity",
  eventDate: "2026-09-25",
  eventTime: "13:00",
  eventAt: new Date("2026-09-25T17:00:00.000Z"),
});
assert.equal(otherEvent.eventDate, "2026-09-25");
assert.equal(otherEvent.eventAt.toISOString(), "2026-09-25T17:00:00.000Z");

console.log("Clinical Trial Perspectives date checks passed.");
console.log(`startDate instant: ${moved.eventAt.toISOString()} (2026-12-01T16:30:00-05:00)`);
