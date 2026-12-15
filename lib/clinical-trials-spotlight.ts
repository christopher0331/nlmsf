/** Clinical Trials Spotlight series. Append an entry here, then add its section on the spotlight page. */

export const CLINICAL_TRIALS_SPOTLIGHT_PATH =
  "/clinical-trials-research-information/clinical-trials-spotlight";

export const CLINICAL_TRIALS_SPOTLIGHT_CANONICAL =
  "https://nlmsf.org/clinical-trials-research-information/clinical-trials-spotlight/";

export const CLINICAL_TRIALS_SPOTLIGHT_TITLE = "Clinical Trials Spotlight | NLMSF";

export const CLINICAL_TRIALS_SPOTLIGHT_DESCRIPTION =
  "Patient-friendly spotlights from NLMSF, including a global study of retroperitoneal sarcoma treatment and the FDA and NIH CURE ID sarcoma initiative.";

export const SPOTLIGHT_ENTRIES = [
  {
    id: "san-diego-ca",
    label: "Clinical Trial Spotlight | San Diego CA",
    title:
      "RESEARCH SPOTLIGHT: Global Variations in Patterns of Care for Retroperitoneal Sarcoma.",
  },
  {
    id: "fda-oce-rare-cancers-cure-id",
    label: "FDA OCE Rare Cancers / CURE ID",
    title: "FDA Oncology Center of Excellence Rare Cancers Program and CURE ID",
  },
] as const;

export type SpotlightEntryId = (typeof SPOTLIGHT_ENTRIES)[number]["id"];
