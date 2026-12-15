import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import CopySpotlightLink from "./CopySpotlightLink";
import {
  CLINICAL_TRIALS_SPOTLIGHT_CANONICAL,
  CLINICAL_TRIALS_SPOTLIGHT_DESCRIPTION,
  CLINICAL_TRIALS_SPOTLIGHT_TITLE,
  SPOTLIGHT_ENTRIES,
} from "@/lib/clinical-trials-spotlight";

const PUBMED_URL = "https://pubmed.ncbi.nlm.nih.gov/40519020/";

const ext = { target: "_blank" as const, rel: "noopener noreferrer" };

export const metadata: Metadata = {
  title: CLINICAL_TRIALS_SPOTLIGHT_TITLE,
  description: CLINICAL_TRIALS_SPOTLIGHT_DESCRIPTION,
  alternates: { canonical: CLINICAL_TRIALS_SPOTLIGHT_CANONICAL },
  openGraph: {
    title: CLINICAL_TRIALS_SPOTLIGHT_TITLE,
    description: CLINICAL_TRIALS_SPOTLIGHT_DESCRIPTION,
    url: CLINICAL_TRIALS_SPOTLIGHT_CANONICAL,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: CLINICAL_TRIALS_SPOTLIGHT_TITLE,
    description: CLINICAL_TRIALS_SPOTLIGHT_DESCRIPTION,
  },
};

const gradientText = {
  background: "linear-gradient(to right, #7e22ce, #4338ca)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
} as const;

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="font-semibold text-violet-700 underline decoration-violet-200 underline-offset-[3px] hover:decoration-violet-700"
      {...ext}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function ClinicalTrialsSpotlightPage() {
  return (
    <main>
      <section
        className="text-center py-12 px-6 md:px-8 rounded-xl shadow-md border border-blue-200 mb-8 max-w-[1400px] mx-auto"
        style={{ background: "linear-gradient(135deg, #eff6ff, #eef2ff)" }}
      >
        <div className="inline-flex items-center bg-white rounded-full py-2 px-4 shadow-sm mb-6">
          <i className="fas fa-flask text-[#7e22ce] mr-2" aria-hidden />
          <span className="text-gray-700 font-medium">Research & Trials</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-extrabold mb-4" style={gradientText}>
          Clinical Trials Spotlight
        </h1>
        <div
          className="h-1 w-16 mx-auto my-6 rounded"
          style={{ background: "linear-gradient(to right, #7e22ce, #4338ca)" }}
          aria-hidden
        />
        <p className="text-xl text-gray-600 max-w-[700px] mx-auto mb-6">
          A series of patient-friendly summaries. Each entry has its own link, so you can share one spotlight without sending the whole page.
        </p>
        <Link
          href="/clinical-trials-research-information"
          className="inline-flex items-center gap-2 text-sm font-semibold text-violet-700 no-underline hover:underline"
        >
          <i className="fas fa-arrow-left text-xs" aria-hidden />
          Clinical Trials & Research Information
        </Link>
      </section>

      <div className="max-w-[1400px] mx-auto py-8 px-4 md:px-6 grid grid-cols-1 gap-10 items-start md:grid-cols-[260px_1fr]">
        <aside className="sticky top-24 max-md:static">
          <nav className="bg-white rounded-xl shadow-sm p-5 border border-gray-200" aria-label="Spotlight entries">
            <h2 className="text-lg font-bold text-gray-900 mb-5 pb-2 border-b-2 border-gray-100">
              In this series
            </h2>
            <div className="flex flex-col gap-1">
              {SPOTLIGHT_ENTRIES.map((entry) => (
                <a
                  key={entry.id}
                  href={`#${entry.id}`}
                  className="block py-2 pl-4 border-l-4 border-violet-500 text-gray-600 no-underline font-medium text-sm hover:text-violet-700 hover:border-violet-700 transition-colors"
                >
                  {entry.label}
                </a>
              ))}
            </div>
          </nav>
        </aside>

        <div className="min-w-0">
          <SanDiegoEntry />
          <CureIdEntry />
        </div>
      </div>
    </main>
  );
}

function SanDiegoEntry() {
  const entry = SPOTLIGHT_ENTRIES[0];
  return (
    <article id={entry.id} className="mb-12 scroll-mt-24">
      <p className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-2">
        {entry.label}
      </p>
      <h2 className="text-xl md:text-2xl font-bold mb-3 text-blue-800">{entry.title}</h2>
      <p className="text-lg text-gray-600 mb-4">
        Understanding Retroperitoneal Sarcoma. What a Global Study Reveals About Treatment Differences and Opportunities for Better Patient Care.
      </p>
      <div className="mb-4">
        <CopySpotlightLink id={entry.id} title={entry.title} />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
        <p className="text-gray-700 mb-2">
          <strong>Research publication: </strong>
          <ExternalLink href={PUBMED_URL}>
            Global Variations in Patterns of Care for Retroperitoneal Sarcoma
          </ExternalLink>
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Journal: </strong>Annals of Surgery | June 16, 2025
        </p>
        <p className="text-gray-700 mb-6">
          <strong>PMID: </strong>
          <ExternalLink href={PUBMED_URL}>40519020</ExternalLink>
        </p>

        <h3 className="text-lg font-bold text-gray-900 mb-3">
          Two sarcoma subtypes addressed in this study
        </h3>
        <ul className="list-disc space-y-2 pl-6 mb-8 marker:text-violet-500 text-gray-700">
          <li>
            <strong>Liposarcoma</strong> – a soft-tissue sarcoma arising from fat cells. It is one of the most common types of retroperitoneal sarcoma.
          </li>
          <li>
            <strong>Leiomyosarcoma (LMS)</strong> – a malignant tumor arising from smooth muscle cells, which can develop in blood vessel walls and other soft tissues in the retroperitoneum.
          </li>
        </ul>

        <nav aria-label="Sections in this spotlight" className="mb-8 rounded-lg border border-violet-100 bg-violet-50/60 p-4">
          <p className="text-sm font-semibold text-violet-900 m-0 mb-2">In this summary</p>
          <ul className="list-none p-0 m-0 space-y-1 text-sm">
            <li>
              <a href="#san-diego-ca-why-this-study-matters" className="text-violet-700 font-medium no-underline hover:underline">
                Why this study matters
              </a>
            </li>
            <li>
              <a href="#san-diego-ca-what-researchers-found" className="text-violet-700 font-medium no-underline hover:underline">
                What did the researchers find?
              </a>
            </li>
            <li>
              <a href="#san-diego-ca-what-this-means" className="text-violet-700 font-medium no-underline hover:underline">
                What does this mean for patients?
              </a>
            </li>
            <li>
              <a href="#san-diego-ca-questions" className="text-violet-700 font-medium no-underline hover:underline">
                Questions patients may want to ask
              </a>
            </li>
            <li>
              <a href="#san-diego-ca-bigger-picture" className="text-violet-700 font-medium no-underline hover:underline">
                The bigger picture
              </a>
            </li>
          </ul>
        </nav>

        <h3 id="san-diego-ca-why-this-study-matters" className="text-xl font-bold mb-4 pb-2 border-b-2 border-blue-200 text-blue-700 scroll-mt-24">
          Why This Study Matters
        </h3>
        <p className="text-gray-700 mb-4">
          How consistently are patients with retroperitoneal sarcoma (RPS) diagnosed and treated around the world? Are patients receiving similar treatment approaches, regardless of where they receive care?
        </p>
        <p className="text-gray-700 mb-4">
          Researchers examined treatment practices across 19 specialized sarcoma referral centers worldwide, evaluating 1,718 patients with primary retroperitoneal sarcoma treated between 2017 and 2022.
        </p>
        <p className="text-gray-700 mb-8">
          The study focused on differences in diagnostic evaluation, surgical approaches, chemotherapy, and radiation therapy.
        </p>

        <h3 id="san-diego-ca-what-researchers-found" className="text-xl font-bold mb-4 pb-2 border-b-2 border-indigo-200 text-indigo-700 scroll-mt-24">
          What Did the Researchers Find?
        </h3>

        <h4 className="text-base font-bold text-gray-900 mb-2">
          1. Surgery: Differences in the extent of tumor removal
        </h4>
        <p className="text-gray-700 mb-4">
          For patients with retroperitoneal liposarcoma, the median rate of comprehensive resection was 64%, but practices varied considerably among centers.
        </p>
        <p className="text-gray-700 mb-4">
          Comprehensive resection was defined as removing the tumor together with the same-side kidney and colon.
        </p>
        <p className="text-gray-700 mb-6">
          Interestingly, high-volume sarcoma centers demonstrated considerably less variation in surgical practices than lower-volume centers.
        </p>

        <h4 className="text-base font-bold text-gray-900 mb-2">
          2. Chemotherapy: Different approaches across subtypes
        </h4>
        <ul className="list-disc space-y-2 pl-6 mb-4 marker:text-indigo-500 text-gray-700">
          <li>
            <strong>Liposarcoma:</strong> Perioperative chemotherapy (given before or after surgery) was rarely used, with a median rate of 0%.
          </li>
          <li>
            <strong>Leiomyosarcoma (LMS):</strong> Chemotherapy was used more frequently, with a median rate of 10%, but there was substantial variation among centers.
          </li>
        </ul>
        <p className="text-gray-700 mb-6">
          Researchers identified continuing uncertainty about the role of chemotherapy in retroperitoneal LMS.
        </p>

        <h4 className="text-base font-bold text-gray-900 mb-2">
          3. Radiation therapy: Changing treatment practices
        </h4>
        <p className="text-gray-700 mb-4">
          Radiation therapy was used relatively infrequently for retroperitoneal LMS.
        </p>
        <p className="text-gray-700 mb-4">
          High-volume centers reported a median use of 18.5%, compared with 5% at lower-volume centers.
        </p>
        <p className="text-gray-700 mb-8">
          Following publication of the STRASS trial, radiation use declined from 19% to 14%, suggesting that the trial influenced clinical practice.
        </p>

        <h3 id="san-diego-ca-what-this-means" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-200 text-teal-700 scroll-mt-24">
          What Does This Mean for Patients?
        </h3>
        <p className="text-gray-700 mb-3">Several important messages emerge:</p>
        <ul className="list-none p-0 m-0 space-y-3 mb-8">
          {[
            ["Specialized sarcoma expertise matters.", " Experience with complex retroperitoneal tumors may contribute to greater consistency in treatment approaches."],
            ["Histology matters.", " Liposarcoma and leiomyosarcoma have different biological characteristics and treatment considerations."],
            ["Treatment decisions are not always straightforward.", " Important questions remain about the benefits of chemotherapy, radiation, and the extent of surgery for different RPS subtypes."],
            ["More research is needed.", " Treatment approaches must continue to evolve as evidence develops."],
          ].map(([lead, rest]) => (
            <li key={lead} className="flex items-start gap-3 text-gray-700">
              <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0 mt-2" aria-hidden />
              <span>
                <strong>{lead}</strong>
                {rest}
              </span>
            </li>
          ))}
        </ul>

        <h3 id="san-diego-ca-questions" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-200 text-teal-700 scroll-mt-24">
          Questions Patients May Want to Ask
        </h3>
        <ol className="list-decimal space-y-3 pl-6 mb-8 text-gray-700 marker:font-bold marker:text-teal-700">
          <li>Has my tumor been reviewed by a multidisciplinary team experienced in my specific sarcoma subtype?</li>
          <li>Would a second opinion at a specialized sarcoma center be beneficial?</li>
          <li>What are the potential benefits and risks of surgery, chemotherapy, or radiation in my particular situation?</li>
          <li>Are there clinical trials or emerging research opportunities relevant to my diagnosis?</li>
          <li>How will my treatment plan address both disease control and quality of life?</li>
        </ol>

        <h3 id="san-diego-ca-bigger-picture" className="text-xl font-bold mb-4 pb-2 border-b-2 border-purple-200 text-purple-700 scroll-mt-24">
          The Bigger Picture: An Opportunity for Patient Advocacy
        </h3>
        <p className="text-gray-700 mb-4">
          This study highlights an important challenge across the sarcoma community: despite advances in research and specialized care, significant treatment uncertainties remain.
        </p>
        <p className="text-gray-700 mb-4">
          Greater collaboration among researchers, physicians, institutions, and patient advocacy organizations is essential to identifying unanswered questions, strengthening clinical research, and ensuring that the patient perspective helps shape future research priorities.
        </p>
        <p className="text-gray-700 mb-8">
          Patients are not simply recipients of research. Their experiences, questions, and priorities should help inform the research that moves the field forward.
        </p>

        <div className="flex gap-4 p-4 bg-amber-50 border border-amber-200 rounded-lg mb-8">
          <i className="fas fa-exclamation-circle text-amber-600 text-xl shrink-0 mt-0.5" aria-hidden />
          <div>
            <h4 className="text-amber-900 font-semibold m-0 mb-1 text-base">Important note</h4>
            <p className="text-amber-900 m-0 text-sm leading-relaxed">
              This was an observational study of treatment patterns, not a clinical trial comparing survival or treatment effectiveness. Its findings apply to primary retroperitoneal sarcomas and should not automatically be generalized to LMS or other sarcomas arising in different anatomical locations.
            </p>
          </div>
        </div>

        <p className="text-gray-700 mb-0 text-sm leading-relaxed">
          <strong>Original publication: </strong>
          Snow H, et al. Global Variations in Patterns of Care for Retroperitoneal Sarcoma. Annals of Surgery, June 16, 2025. PMID 40519020.{" "}
          <ExternalLink href={PUBMED_URL}>{PUBMED_URL}</ExternalLink>
        </p>
      </div>
    </article>
  );
}

function CureIdEntry() {
  const entry = SPOTLIGHT_ENTRIES[1];
  return (
    <article id={entry.id} className="mb-12 scroll-mt-24">
      <p className="text-xs font-bold uppercase tracking-widest text-violet-700 mb-2">
        {entry.label}
      </p>
      <h2 className="text-xl md:text-2xl font-bold mb-3 text-blue-800">{entry.title}</h2>
      <div className="mb-4">
        <CopySpotlightLink id={entry.id} title={entry.title} />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
        <p className="text-gray-700 mb-4">
          <ExternalLink href="https://www.fda.gov/about-fda/oncology-center-excellence/oce-rare-cancers-program">
            FDA Oncology Center of Excellence Rare Cancers program
          </ExternalLink>
        </p>
        <p className="text-gray-700 mb-4">
          CURE ID is a website and mobile app jointly developed by the FDA and NIH where patients, caregivers, and providers can share treatment experiences. It is relevant to rare cancers and drug repurposing. For sarcoma, CURE ID is now an established initiative, no longer a pilot.
        </p>
        <ul className="list-none p-0 m-0 space-y-2">
          <li>
            <ExternalLink href="https://cure.ncats.io/about">CURE ID</ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://cure.ncats.io/resources/guides">CURE ID guides</ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://cure.ncats.io/pilot-overview/sarcoma">
              CURE ID sarcoma initiative
            </ExternalLink>
          </li>
        </ul>
      </div>
    </article>
  );
}
