import type { Metadata } from "next";
import Image from "next/image";
import "./research-initiatives.css";

export const metadata: Metadata = {
  title: "Research Initiatives | NLMSF",
  description:
    "Accelerating LMS research through collaboration between scientists and patient communities.",
};

const ext = { target: "_blank" as const, rel: "noopener noreferrer" as const };

const NAV = [
  { href: "#introduction", label: "Introduction" },
  { href: "#roundtable", label: "International LMS Research Roundtable" },
  { href: "#lms-information", label: "LMS Information" },
  { href: "#position-paper", label: "Position Paper" },
  { href: "#publications", label: "Research Publications" },
  { href: "#general-sarcoma", label: "General Sarcoma" },
  { href: "#voices", label: "Voices" },
  { href: "#funding-news", label: "Funding & News" },
  { href: "#collaborators", label: "Collaborators" },
  { href: "#seals", label: "Seals" },
];

const COLLABORATORS = [
  {
    src: "/images/research-initiatives/aacr.jpg",
    alt: "AACR, American Association for Cancer Research",
    width: 122,
    height: 100,
  },
  {
    src: "/images/research-initiatives/asco.jpg",
    alt: "ASCO",
    width: 272,
    height: 100,
  },
  {
    src: "/images/research-initiatives/ctos.png",
    alt: "CTOS, bringing together the world's sarcoma specialists",
    width: 300,
    height: 37,
  },
  {
    src: "/images/research-initiatives/oncoscape.jpg",
    alt: "Oncoscape",
    width: 318,
    height: 125,
  },
  {
    src: "/images/research-initiatives/orien.jpg",
    alt: "ORIEN, Oncology Research Information Exchange Network",
    width: 190,
    height: 100,
  },
  {
    src: "/images/research-initiatives/rcrf.png",
    alt: "RCRF, The Rare Cancer Research Foundation",
    width: 475,
    height: 323,
  },
  {
    src: "/images/research-initiatives/sarc.png",
    alt: "SARC, collaborating to cure sarcoma",
    width: 150,
    height: 50,
  },
];

const SEALS = [
  {
    src: "/images/research-initiatives/charity-navigator.jpg",
    alt: "Charity Navigator Four Star Charity",
    width: 111,
    height: 111,
  },
  {
    src: "/images/research-initiatives/guidestar-gold.jpg",
    alt: "GuideStar Gold Participant",
    width: 167,
    height: 122,
  },
  {
    src: "/images/great-non-profits.png",
    alt: "GreatNonprofits Top-Rated Nonprofit",
    width: 796,
    height: 418,
  },
];

export default function ResearchInitiativesPage() {
  return (
    <main className="research-initiatives-page">
      <div className="ri-wrap">
        <section className="ri-hero">
          <div className="ri-hero-badge">Research</div>
          <h1 className="ri-hero-title">Research Initiatives</h1>
          <p className="ri-hero-sub">
            Where Purpose Meets Progress — accelerating LMS research through collaboration between
            scientists and patient communities.
          </p>
          <div className="ri-hero-ctas">
            <a href="https://nlmsf.org/donate/" {...ext} className="ri-btn ri-btn-primary">
              Donate Now
            </a>
            <a href="https://nlmsf.org/support/" {...ext} className="ri-btn ri-btn-outline">
              Support Research
            </a>
          </div>
        </section>

        <div className="ri-layout">
          <aside className="ri-sidebar">
            <nav className="ri-side-nav" aria-label="Research Initiatives Navigation">
              <p className="ri-nav-title">On this page</p>
              <div className="ri-side-links">
                {NAV.map((item) => (
                  <a key={item.href} href={item.href} className="ri-side-link">
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>
            <div className="ri-side-cta">
              <p className="ri-side-cta-title">Support LMS Research</p>
              <p>Your gift fuels collaborative research and survivorship programs.</p>
              <a
                href="https://nlmsf.org/donate/"
                {...ext}
                className="ri-btn ri-btn-light ri-w-full"
              >
                Donate Now
              </a>
            </div>
          </aside>

          <div className="ri-main">
            <section className="ri-section" id="introduction">
              <h2 className="ri-section-title">Introduction</h2>
              <div className="ri-card">
                <p className="ri-lead">
                  <em>
                    “<strong>Where Purpose Meets Progress</strong> – accelerating progress for
                    Leiomyosarcoma research, through advancing collaborative priorities of the
                    research community and the patient communities served by the NLMSF.”
                  </em>
                </p>
              </div>
              <div className="ri-note">
                <p>
                  <strong>Dedication:</strong> This website is dedicated to Gilles Frydman and to all
                  the contributors of the original Leiomyosarcoma.info website (listed{" "}
                  <a href="https://leiomyosarcoma.info/contributors/" {...ext}>
                    on the Leiomyosarcoma.info contributors page
                  </a>
                  ) who provided a valuable compass to guide LMS patients, caregivers, and families.
                </p>
                <p>
                  This research site is also dedicated to the heroes among us — patients and families —
                  and the researchers who work tirelessly to better understand this rare and complex
                  sarcoma, advancing treatment options and improving survivorship.
                </p>
              </div>
            </section>

            <section className="ri-section" id="roundtable">
              <h2 className="ri-section-title">International LMS Research Roundtable</h2>
              <div className="ri-card">
                <div className="ri-partner-logos">
                  <Image
                    src="/images/nlmsf-logo.png"
                    alt="NLMSF Logo"
                    width={964}
                    height={934}
                  />
                  <Image
                    src="/images/researchRoundtableLogo.jpg"
                    alt="International Leiomyosarcoma Research Roundtable Logo"
                    width={330}
                    height={330}
                  />
                  <Image
                    src="/images/research-initiatives/spagn.png"
                    alt="SPAGN Logo"
                    width={240}
                    height={269}
                  />
                </div>
                <p>
                  A global initiative bringing together the Sarcoma Research Community for a
                  collaborative focus on the future of Leiomyosarcoma investigational research and
                  clinical trials with a mission of:
                </p>
                <ul className="ri-list">
                  <li>Bringing together sarcoma experts for a focused meeting only on Leiomyosarcoma.</li>
                  <li>
                    Discussing and understanding the current state of LMS with its research, diagnosis,
                    and treatment challenges.
                  </li>
                  <li>
                    Developing work plans to close gaps and improve precision LMS research and
                    patient-treatment protocols — SEE PUBLICATION:{" "}
                    <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7924026/" {...ext}>
                      Publication
                    </a>
                  </li>
                  <li>
                    Advising and directing the NLMSF on LMS precision research projects, including
                    solicitation and funding of grant proposals.
                  </li>
                </ul>
                <h3 className="ri-subtitle">Current Roundtable Workgroups</h3>
                <ul className="ri-list">
                  <li>LMS Cell Lines / PDX Models</li>
                  <li>Multiomics</li>
                  <li>Gynecologic / STUMP</li>
                  <li>Clinical Trials Assessment</li>
                  <li>Imaging Strategies and Radiomics</li>
                </ul>
              </div>
            </section>

            <section className="ri-section" id="lms-information">
              <h2 className="ri-section-title">Leiomyosarcoma Information</h2>
              <div className="ri-card">
                <h3>What is Leiomyosarcoma (LMS)?</h3>
                <p>
                  <a href="https://nlmsf.org/what-is-leiomyosarcoma/" {...ext}>
                    Read overview on NLMSF.org
                  </a>
                </p>
                <p>
                  <a href="https://leiomyosarcoma.info/uterine-leiomyosarcoma/" {...ext}>
                    Uterine sarcoma and uterine leiomyosarcoma
                  </a>
                </p>
              </div>
            </section>

            <section className="ri-section" id="position-paper">
              <h2 className="ri-section-title">Unmet Needs &amp; Future Perspectives</h2>
              <div className="ri-split">
                <div className="ri-card">
                  <div className="ri-logo-block">
                    <Image
                      src="/images/research-initiatives/cancers.png"
                      alt="Cancers diagram"
                      width={307}
                      height={103}
                      sizes="220px"
                    />
                  </div>
                  <h3>NLMSF &amp; SPAEN Position Paper</h3>
                  <p>
                    Unmet Medical Needs and Future Perspectives for Leiomyosarcoma Patients — a
                    position paper from the National Leiomyosarcoma Foundation (NLMSF) and Sarcoma
                    Patients EuroNet (SPAEN).
                  </p>
                  <p>
                    <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7924026/" {...ext}>
                      Learn more (NIH/PMC)
                    </a>
                  </p>
                </div>

                <div className="ri-card ri-person">
                  <Image
                    src="/images/research-initiatives/bernd-kasper.jpg"
                    alt="Bernd Kasper, MD, PhD"
                    width={150}
                    height={150}
                    sizes="96px"
                    className="ri-avatar"
                  />
                  <div className="ri-person-info">
                    <h4>Principal Author: Bernd Kasper, MD, PhD</h4>
                    <p>
                      Professor, Universitätsmedizin Mannheim | NLMSF–SPAEN Executive Committee |
                      International LMS Research Roundtable
                    </p>
                    <p>
                      <a href="https://tarpswg.org/meet-the-experts/bernd-kasper-2/" {...ext}>
                        About Dr. Kasper
                      </a>
                    </p>
                    <hr className="ri-divider" />
                    <p>
                      <strong>What Clinical Trials are Needed for LMS?</strong>
                    </p>
                    <p>
                      <a href="https://pubmed.ncbi.nlm.nih.gov/35275323/" {...ext}>
                        Kasper 2022 — Research Update (PDF)
                      </a>
                    </p>
                    <Image
                      src="/images/research-initiatives/pubmed.jpg"
                      alt="PubMed"
                      className="ri-pubmed"
                      width={900}
                      height={678}
                      sizes="168px"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="ri-section" id="publications">
              <h2 className="ri-section-title">Comprehensive Research Publications</h2>
              <div className="ri-card">
                <div className="ri-pub">
                  <div className="ri-person-sm">
                    <Image
                      src="/images/research-initiatives/rebecca-gladdy.jpg"
                      alt="Rebecca Gladdy, MD, PhD"
                      width={280}
                      height={300}
                      sizes="96px"
                    />
                    <div className="ri-person-text">
                      <strong>Rebecca Gladdy, MD, PhD</strong>
                      <div>
                        <a href="https://tarpswg.org/meet-the-experts/rebecca-gladdy/" {...ext}>
                          About Dr. Gladdy
                        </a>
                      </div>
                    </div>
                  </div>
                  <p>
                    <strong>
                      Lineage-defined leiomyosarcoma subtypes emerge years before diagnosis and
                      determine patient survival
                    </strong>
                  </p>
                  <p>
                    <a href="https://www.nature.com/articles/s41467-021-24677-6" {...ext}>
                      Nature Communications (2021)
                    </a>
                  </p>
                </div>
              </div>
            </section>

            <section className="ri-section" id="general-sarcoma">
              <h2 className="ri-section-title">General Sarcoma Information</h2>
              <div className="ri-card">
                <p>
                  <a
                    href="https://www.cancer.org/cancer/soft-tissue-sarcoma/about/key-statistics.html"
                    {...ext}
                  >
                    Sarcoma statistics — American Cancer Society
                  </a>
                </p>
              </div>
            </section>

            <section className="ri-section" id="voices">
              <h2 className="ri-section-title">Voices from the Research Community</h2>
              <div className="ri-voices">
                <div className="ri-card ri-quote">
                  <Image
                    src="/images/research-initiatives/scott-okuno.jpg"
                    alt="Scott Okuno, MD"
                    width={280}
                    height={280}
                    sizes="96px"
                  />
                  <h3>Scott Okuno, MD — Professor of Oncology, Mayo Clinic</h3>
                  <p>
                    “We are continuously updating this website to provide information on advances in
                    Leiomyosarcoma research as well as the numerous collaborations that are occurring.
                    The NLMSF has additional resources about Leiomyosarcoma on the NLMSF.org site. We
                    are interested in your feedback as we continue to strive to improve sharing of
                    Leiomyosarcoma information.”
                  </p>
                </div>
                <div className="ri-card ri-quote">
                  <Image
                    src="/images/research-initiatives/seth-pollack.jpg"
                    alt="Seth Pollack, MD"
                    width={217}
                    height={300}
                    sizes="96px"
                  />
                  <h3>Seth Pollack, MD — Director, Sarcoma Program, Lurie Cancer Center</h3>
                  <p>
                    “I love the NLMSF – I love the patient programs held – your signature support
                    advocacy to collaborate with sarcoma centers. LMS is common enough to have had a
                    specific focus initiative — and the NLMSF was many steps ahead of the curve to
                    launch the LMS International Research Roundtable — to support patients in this
                    way, and focus on LMS-specific research and support in the research landscape.”
                  </p>
                </div>
                <div className="ri-card ri-quote">
                  <Image
                    src="/images/research-initiatives/arun-singh.jpg"
                    alt="Arun Singh, MD"
                    width={121}
                    height={121}
                    sizes="96px"
                  />
                  <h3>Arun Singh, MD — Associate Professor, Sarcoma Service, UCLA</h3>
                  <p>
                    “The National Leiomyosarcoma Foundation is an important organization that strives
                    to gather a critical mass of patients, scientists, patient advocates and physicians
                    to learn more about this rare disease. Within the NLMSF, the LMS Research Roundtable
                    organizes cutting-edge research and strives to innovate the ways that this disease
                    is treated.”
                  </p>
                </div>
              </div>
            </section>

            <section className="ri-section" id="funding-news">
              <h2 className="ri-section-title">Funding &amp; Collaborative News</h2>
              <div className="ri-card">
                <h3>University of Michigan to lead multi-site $12M grant to study rare sarcoma</h3>
                <p>
                  “We recognized that to effectively study a rare cancer we had to assemble an
                  outstanding international team from premier sarcoma centers,” said principal
                  investigator Scott Schuetze, MD, PhD.
                </p>
                <p>
                  <a
                    href="https://www.newswise.com/articles/u-m-to-lead-multi-site-12m-grant-to-study-rare-type-of-sarcoma"
                    {...ext}
                  >
                    Read the announcement
                  </a>
                </p>
                <p>
                  The NLMSF is proud to have committed to a five-year funding pledge of support for
                  this LMS-specific research, and pleased that Dr. Mitch Achee (LMS survivor and
                  physician) was selected to be a member of the External Advisory Board for the SPORE.
                  He will lead the engagement of the LMS patient advocate group for this initiative.
                </p>
                <p>— Annie Achee, NLMSF</p>
              </div>
            </section>

            <section className="ri-section" id="collaborators">
              <h2 className="ri-section-title">NLMSF Collaborators</h2>
              <div className="ri-logos">
                {COLLABORATORS.map((logo) => (
                  <div key={logo.src} className="ri-logo-card">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={logo.width}
                      height={logo.height}
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="ri-section" id="seals">
              <h2 className="ri-section-title">Charity &amp; GuideStar Seals</h2>
              <div className="ri-seals">
                {SEALS.map((seal) => (
                  <div key={seal.src} className="ri-seal">
                    <Image
                      src={seal.src}
                      alt={seal.alt}
                      width={seal.width}
                      height={seal.height}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
