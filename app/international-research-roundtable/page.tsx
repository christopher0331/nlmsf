import type { Metadata } from "next";
import Image from "next/image";
import "./international-research-roundtable.css";

export const metadata: Metadata = {
  title: "International Leiomyosarcoma Research Roundtable | NLMSF",
  description:
    "A global initiative uniting researchers, clinicians, and advocates to accelerate precision research and improve patient outcomes in LMS.",
};

const ext = { target: "_blank" as const, rel: "noopener noreferrer" as const };

export default function InternationalResearchRoundtablePage() {
  return (
    <div className="irr-page">
      <section className="hero">
        <div className="badge">
          <i className="fas fa-globe" aria-hidden />
          <span>Global Collaboration</span>
        </div>
        <h1 className="hero-title">International Leiomyosarcoma Research Roundtable</h1>
        <div className="divider" />
        <p className="hero-description">
          A global initiative uniting researchers, clinicians, and advocates to accelerate precision research and improve patient outcomes in LMS.
        </p>
      </section>

      <div className="wp-lms-container">
        <aside className="page-nav">
          <h3 className="sidebar-title">Page Contents</h3>
          <div className="nav-section section-save-the-date">
            <a href="#save-the-date-2027" className="nav-link">2027 Save the Date</a>
          </div>
          <div className="nav-section section-intro">
            <a href="#intro" className="nav-link">Introduction</a>
          </div>
          <div className="nav-section section-gallery">
            <a href="#roundtable-gallery" className="nav-link">Annual Meeting Gallery</a>
          </div>
          <div className="nav-section section-publications">
            <a href="#roundtable-publications" className="nav-link">Roundtable Publications</a>
          </div>
          <div className="nav-section section-testimonials">
            <a href="#roundtable-testimonials" className="nav-link">Roundtable Testimonials</a>
          </div>
          <div className="nav-section section-rfp">
            <a href="#rfp-announcement" className="nav-link">RFP Announcement</a>
          </div>
          <div className="nav-section section-grant">
            <a href="#grant-proposal" className="nav-link">Grant Proposals &amp; Grantees</a>
          </div>
          <div className="nav-section section-resources">
            <a href="#additional-info" className="nav-link">Additional Resources</a>
          </div>
        </aside>

        <div className="main-content">
          <div id="save-the-date-2027" className="content-section">
            <h2 className="section-title indigo">Save the Date</h2>
            <div className="save-the-date-2027-card">
              <a
                href="/documents/roundtable/nlmsf-2027-boston-roundtable-save-the-date.pdf"
                className="save-the-date-2027-thumb"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/images/roundtable/nlmsf-2027-boston-roundtable-save-the-date.jpg"
                  alt="Save the Date flyer for the 9th Annual Roundtable, October 8-9, 2027, Boston, Massachusetts, for researchers only"
                  width={800}
                  height={1035}
                />
              </a>
              <div className="save-the-date-2027-body">
                <p className="save-the-date-2027-kicker">Save the Date</p>
                <h3 className="save-the-date-2027-title">9th Annual Roundtable</h3>
                <p className="save-the-date-2027-detail">October 8-9, 2027</p>
                <p className="save-the-date-2027-detail">Boston, Massachusetts</p>
                <p className="save-the-date-2027-audience">For Researchers Only</p>
                <a
                  href="/documents/roundtable/nlmsf-2027-boston-roundtable-save-the-date.pdf"
                  className="save-the-date-2027-download"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download the Save the Date (PDF)
                </a>
              </div>
            </div>
          </div>

          <div id="intro" className="content-section">
            <h2 className="section-title indigo">International LMS Research Roundtable</h2>
            <div className="content-panel indigo">
              <div className="logos-row">
                <div className="logo-item">
                  <Image
                    src="https://leiomyosarcoma.info/wp-content/uploads/2024/08/NLMSF-Logo-Updated-30-Apr-2023-300x297.png"
                    alt="NLMSF Logo"
                    className="logo-img"
                    width={300}
                    height={297}
                  />
                </div>
                <div className="logo-item">
                  <Image
                    src="/images/researchRoundtableLogo.jpg"
                    alt="International Leiomyosarcoma Research Roundtable Logo"
                    className="logo-img logo-img-roundtable"
                    width={300}
                    height={120}
                  />
                </div>
                <div className="logo-item">
                  <Image
                    src="https://leiomyosarcoma.info/wp-content/uploads/2023/03/SPAGN-Logo.png"
                    alt="SPAGN Logo"
                    className="logo-img"
                    width={300}
                    height={120}
                  />
                </div>
              </div>
              <p>
                A global initiative bringing together the Sarcoma Research Community for a collaborative focus on the future of Leiomyosarcoma investigational research and clinical trials with a mission of:
              </p>
              <ul>
                <li>Bringing together sarcoma experts for a focused meeting only on Leiomyosarcoma.</li>
                <li>Discussing and understanding the current state of LMS with its research, diagnosis, and treatment challenges.</li>
                <li>Developing work plans to close gaps and improve precision LMS research and patient-treatment protocols – SEE PUBLICATION: <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7924026/" {...ext}>Publication</a></li>
                <li>Advising and directing the NLMSF on LMS precision research projects, including solicitation and funding of grant proposals.</li>
              </ul>
              <h2>Current Roundtable Workgroups</h2>
              <ul>
                <li>LMS Cell Lines / PDX Models and Multiomics</li>
                <li>Gynecologic / STUMP</li>
                <li>Clinical Trials Assessment</li>
                <li>Imaging Strategies and Radiomics</li>
              </ul>
            </div>
          </div>

          <div id="roundtable-gallery" className="content-section">
            <h2 className="section-title indigo">Annual Meeting Gallery</h2>
            <div className="annual-gallery">
              <section className="gallery-year" aria-labelledby="gallery-year-2019">
                <h3 id="gallery-year-2019" className="gallery-year-title">
                  2019 <span className="gallery-year-place">Miami</span>
                  <span className="gallery-year-tag">Inaugural</span>
                </h3>
                <div className="gallery-grid gallery-grid-single">
                  <figure className="gallery-card">
                    <div className="gallery-frame">
                      <Image
                        src="/images/roundtable/2019-miami-inaugural.png"
                        alt="International LMS Research Roundtable 2019 - Miami Inaugural"
                        width={2076}
                        height={1096}
                        sizes="(min-width: 1024px) 360px, 95vw"
                      />
                    </div>
                    <figcaption>International LMS Research Roundtable 2019 - Miami Inaugural</figcaption>
                  </figure>
                </div>
              </section>

              <section className="gallery-year" aria-labelledby="gallery-year-2020-2021">
                <h3 id="gallery-year-2020-2021" className="gallery-year-title">
                  2020-2021 <span className="gallery-year-place">Virtual</span>
                </h3>
                <div className="gallery-grid gallery-grid-single">
                  <figure className="gallery-card">
                    <div className="gallery-frame">
                      <Image
                        src="/images/roundtable/2020-2021-virtual.jpg"
                        alt="International LMS Research Roundtable 2020-2021 - Virtual"
                        width={1854}
                        height={1009}
                        sizes="(min-width: 1024px) 360px, 95vw"
                      />
                    </div>
                    <figcaption>International LMS Research Roundtable 2020-2021 - Virtual</figcaption>
                  </figure>
                </div>
              </section>

              <section className="gallery-year" aria-labelledby="gallery-year-2022">
                <h3 id="gallery-year-2022" className="gallery-year-title">
                  2022 <span className="gallery-year-place">Chicago</span>
                </h3>
                <div className="gallery-grid gallery-grid-single">
                  <figure className="gallery-card">
                    <div className="gallery-frame">
                      <Image
                        src="/images/roundtable/2022-chicago.jpeg"
                        alt="International LMS Research Roundtable 2022 - Chicago"
                        width={2560}
                        height={1920}
                        sizes="(min-width: 1024px) 360px, 95vw"
                      />
                    </div>
                    <figcaption>International LMS Research Roundtable 2022 - Chicago</figcaption>
                  </figure>
                </div>
              </section>

              <section className="gallery-year" aria-labelledby="gallery-year-2023">
                <h3 id="gallery-year-2023" className="gallery-year-title">
                  2023 <span className="gallery-year-place">Houston</span>
                </h3>
                <div className="gallery-grid gallery-grid-single">
                  <figure className="gallery-card">
                    <div className="gallery-frame">
                      <Image
                        src="/images/roundtable/2023-houston.jpg"
                        alt="International LMS Research Roundtable 2023 - Houston"
                        width={320}
                        height={240}
                        sizes="(min-width: 1024px) 360px, 95vw"
                      />
                    </div>
                    <figcaption>International LMS Research Roundtable 2023 - Houston</figcaption>
                  </figure>
                </div>
              </section>

              <section className="gallery-year" aria-labelledby="gallery-year-2024">
                <h3 id="gallery-year-2024" className="gallery-year-title">2024</h3>
                <div className="gallery-grid">
                  <figure className="gallery-card">
                    <div className="gallery-frame">
                      <Image
                        src="/images/roundtable/2024-toronto.jpg"
                        alt="International LMS Research Roundtable 2024 - Toronto"
                        width={2560}
                        height={1707}
                        sizes="(min-width: 1024px) 360px, 95vw"
                      />
                    </div>
                    <figcaption>International LMS Research Roundtable 2024 - Toronto</figcaption>
                  </figure>
                  <figure className="gallery-card">
                    <div className="gallery-frame">
                      <Image
                        src="/images/roundtable/2024-nlmsf-spagn-roundtable-group-photo.jpg"
                        alt="Group photo of participants at the 2024 NLMSF-SPAGN International LMS Research Roundtable, September 27, 2024"
                        width={2000}
                        height={1333}
                        sizes="(min-width: 1024px) 360px, 95vw"
                      />
                    </div>
                    <figcaption>
                      2024 NLMSF-SPAGN International LMS Research Roundtable &mdash; September 27, 2024
                    </figcaption>
                  </figure>
                </div>
              </section>

              <section className="gallery-year" aria-labelledby="gallery-year-2026">
                <h3 id="gallery-year-2026" className="gallery-year-title">
                  2026 <span className="gallery-year-place">Milan</span>
                </h3>
                <div className="gallery-grid gallery-grid-single">
                  <figure id="milan-roundtable-photo" className="gallery-card">
                    <div className="gallery-frame">
                      <Image
                        src="/images/roundtable/milan-roundtable-group-photo.jpg"
                        alt="Group photo of participants at the 2026 International Leiomyosarcoma Roundtable, Milan, Italy (IEO, October 2–3, 2026)"
                        width={2048}
                        height={873}
                        sizes="(min-width: 1024px) 360px, 95vw"
                      />
                    </div>
                    <figcaption>
                      2026 International Leiomyosarcoma Roundtable &mdash; Milan, Italy (IEO, October 2&ndash;3, 2026)
                    </figcaption>
                  </figure>
                </div>
              </section>
            </div>
          </div>

          <div id="roundtable-publications" className="content-section">
            <h2 id="publications" className="section-title rose">International Research Roundtable Publications</h2>
            <div className="content-panel rose">
              <p>
                Consensus papers from the International LMS Research Roundtable and its patient-advocacy partners.
              </p>
              <h3 className="pub-year">2026</h3>
              <div className="pub-list">
                <article className="pub-card pub-card-featured">
                  <h4>Management of Soft Tissue and Visceral Leiomyosarcomas</h4>
                  <p className="pub-meta">
                    Campos F, Gladdy R, Achee A, et al; Leiomyosarcoma Global Consensus Group. <em>JAMA Oncology</em>. Published online September 10, 2026. doi:10.1001/jamaoncol.2026.3366
                  </p>
                  <p>
                    This publication brings together an international group of leiomyosarcoma specialists, researchers, and patient advocates to provide a current consensus on how leiomyosarcoma should be diagnosed, treated, and studied, and to identify the questions researchers still need to answer.
                  </p>
                  <p>
                    <a href="https://doi.org/10.1001/jamaoncol.2026.3366" {...ext}>
                      Read in JAMA Oncology
                    </a>
                    {" · "}
                    <a href="/documents/patient-family-summary-management-of-soft-tissue-and-visceral-leiomyosarcomas.pdf">
                      Patient-Family summary (PDF)
                    </a>
                  </p>
                </article>
              </div>
              <h3 className="pub-year">2021</h3>
              <div className="pub-list">
                <article className="pub-card">
                  <h4>
                    Unmet Medical Needs and Future Perspectives for Leiomyosarcoma Patients—A Position Paper from the National LeioMyoSarcoma Foundation (NLMSF) and Sarcoma Patients EuroNet (SPAEN)
                  </h4>
                  <p className="pub-meta">
                    Kasper B, Achee A, Schuster K, et al. <em>Cancers</em>. 2021;13(4):886. Published online February 20, 2021. doi:10.3390/cancers13040886
                  </p>
                  <p>
                    This white paper arose from a leiomyosarcoma research meeting in October 2020 hosted by the National Leiomyosarcoma Foundation (NLMSF) and Sarcoma Patients EuroNet (SPAEN). It summarizes state-of-the-art treatments, identifies knowledge gaps and unmet needs, and guides the community toward clinical trials and basic research that can close those gaps.
                  </p>
                  <p>
                    <a href="https://pubmed.ncbi.nlm.nih.gov/33672607/" {...ext}>
                      Read on PubMed
                    </a>
                    {" · "}
                    <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7924026/" {...ext}>
                      Read on PubMed Central
                    </a>
                    {" · "}
                    <a href="https://www.mdpi.com/2072-6694/13/4/886" {...ext}>
                      Read on MDPI
                    </a>
                  </p>
                </article>
              </div>
            </div>
          </div>

          <div id="roundtable-testimonials" className="content-section">
            <h2 className="section-title blue">Roundtable Testimonials</h2>
            <div className="content-panel blue">
              <figure className="roundtable-testimonial">
                <blockquote>
                  &ldquo;Even though I have not joined the NLMSF from the very beginning, I was truly inspired by the dedication and commitment of this group of medical experts together with patient advocates helping to shape the future management strategies and research areas for patients with leiomyosarcomas.&rdquo;
                </blockquote>
                <figcaption>
                  <strong>Dr. Bernd Kasper</strong>, Germany
                  <span>Workgroup Leader, Clinical Trials Workgroup &middot; author of the September 10, 2026 JAMA Oncology consensus publication</span>
                </figcaption>
              </figure>
              <p className="roundtable-testimonial-link">
                <a href="https://jamanetwork.com/journals/jamaoncology/article-abstract/2853976" {...ext}>
                  Read the JAMA Oncology publication: Management of Soft Tissue and Visceral Leiomyosarcomas
                </a>
              </p>
            </div>
          </div>

          <div id="rfp-announcement" className="content-section">
            <h2 className="section-title indigo">RFP Announcement for the 2026-2027 Research Grant</h2>
            <div className="content-panel indigo">
              <p className="lead"><strong>NATIONAL LEIOMYOSARCOMA FOUNDATION</strong></p>
              <p className="lead"><strong>2026-2027 RESEARCH GRANT ANNOUNCEMENT</strong></p>
              <p className="deadline"><strong>LOI deadline:</strong> April 15th, 2025</p>
              <p>Please submit to:</p>
              <ul>
                <li>Matthew Hemming, M.D., PhD.: <a href="mailto:matthew.hemming@umassmemorial.org">matthew.hemming@umassmemorial.org</a></li>
                <li>Alessandra Maleddu M.D.: <a href="mailto:alessandra.maleddu@cuanschutz.edu">alessandra.maleddu@cuanschutz.edu</a></li>
              </ul>
              <h3>Introduction</h3>
              <p>
                The National Leiomyosarcoma Foundation (NLMSF) is dedicated to meeting the needs of leiomyosarcoma (LMS) patients, caregivers, and families through education and research. In order to facilitate advances in the treatment of LMS through research, the NLMSF is accepting research proposals for pilot studies that will launch &quot;out of the box&quot; ideas and new research trajectories to move the field forward.
              </p>
              <h3>Scope of the Award / Areas of Interest</h3>
              <p>
                All direct funds must be used to support LMS research. Proposals involving any scientific discipline are allowed including those related to biomarkers and imaging. This award was created to support basic and translational research. Other highly translational projects that are not based in a traditional wet lab may be considered (for example: in silico computational biology, radiomics, etc.); however, investigators who are considering submitting a non-traditional research project are highly encouraged to discuss the appropriateness of their project ahead of time. Clinical research (interventional trials) will not be supported by this award; however, work studying human samples and annotated data sets obtained from clinical trials is allowed. Studies requiring human samples must show documentation of IRB approval prior to awarding of funds (or document waivers if applicable).
              </p>
              <h3>Letter of Intent (LOI) Overview</h3>
              <p>
                The NLMSF seeks LOIs for research grant funding. The total award will be $50,000 per year for 2 years. Indirect costs should not exceed 10% of the total budget.
              </p>
              <p>The LOI should consist of:</p>
              <ol>
                <li>Proposed research (2 page maximum)</li>
                <li>Applicant NIH Biosketch</li>
              </ol>
              <h3>Key Dates</h3>
              <ul>
                <li><strong>LOI due:</strong> April 15th, 2025</li>
                <li><strong>Invitations for full proposal sent:</strong> May 30th, 2025</li>
                <li><strong>Full proposal due:</strong> August 31st, 2025</li>
                <li><strong>Announcement:</strong> November 2025</li>
                <li><strong>Funding start date:</strong> January 2026</li>
              </ul>
            </div>
          </div>

          <div id="grant-proposal" className="content-section">
            <h2 className="section-title teal">NLMSF - Annual Call for Research Grant Proposals</h2>
            <div className="content-panel teal">
              <p><strong>Mission and Purpose of The International LMS Research Roundtable</strong></p>
              <h3>N L M S F 2024 RFP Announcement: Call for Leiomyosarcoma Research Grant Proposals for 2025-2026 Funding</h3>
              <p>
                The National Leiomyosarcoma Foundation (NLMSF) is dedicated to meeting the needs of LMS patients, caregivers, and families through education and research. Proposals for pilot studies launching innovative research trajectories are now being accepted.
              </p>
              <p>
                Find all the 2024 RFP details here:{" "}
                <a href="https://docs.google.com/document/d/1X1Q0ifAnUnSWfTFMlkyDF95ypJyy3f2o/edit?usp=drive_link" {...ext}>View the 2024 LMS research grant RFP details</a>
              </p>

              <h2>Congratulations to the NLMSF Research Grantees</h2>
              <div className="grantee">
                <Image
                  src="https://leiomyosarcoma.info/wp-content/uploads/2024/03/Nucci-Photo.jpg"
                  alt="Maria Nucci, M.D."
                  width={96}
                  height={96}
                />
                <div className="grantee-info">
                  <h3>Maria Nucci, M.D.</h3>
                  <p>
                    Division Chief, Perinatal Pathology, Brigham and Women&apos;s Hospital<br />
                    Professor of Pathology, Harvard Medical School
                  </p>
                  <p>
                    Project: Build a platform for characterization of uterine leiomyosarcoma using advanced AI techniques by combining genetic and histology markers to predict recurrence.
                  </p>
                </div>
              </div>
              <div className="grantee">
                <Image
                  src="https://leiomyosarcoma.info/wp-content/uploads/2024/03/Amant-Photo.jpg"
                  alt="Frederic Amant, M.D., Ph.D."
                  width={96}
                  height={96}
                />
                <div className="grantee-info">
                  <h3>Frederic Amant, M.D., Ph.D.</h3>
                  <p>Professor, Gynecologic Oncology, Univ. Hospitals Leuven, Belgium</p>
                  <p>
                    Projects include investigating PI3K/mTOR inhibition effects on LMS tumors and combining humanized PDX models with immune checkpoint blockade.
                  </p>
                </div>
              </div>
              <div className="grantees">
                <div className="grantee">
                  <Image
                    src="https://leiomyosarcoma.info/wp-content/uploads/2023/03/Joanna-Przybyl-Photo-300x300.jpg"
                    alt="Joanna Przybyl, PhD."
                    width={96}
                    height={96}
                  />
                  <div className="grantee-info">
                    <h3>Joanna Przybyl, PhD.</h3>
                    <p>
                      McGill University, Montreal, Quebec, Canada<br />
                      Project: Development of a Multi-Omic Liquid Biopsy Assay for the Pre-Operative Diagnosis of Uterine Leiomyosarcoma.
                    </p>
                  </div>
                </div>
                <div className="grantee">
                  <Image
                    src="https://leiomyosarcoma.info/wp-content/uploads/2023/03/Chudasama-Photo-300x300.jpg"
                    alt="Priya Chudasama, Ph.D."
                    width={96}
                    height={96}
                  />
                  <div className="grantee-info">
                    <h3>Priya Chudasama, Ph.D.</h3>
                    <p>
                      German Cancer Research Center, Heidelberg, Germany<br />
                      Project: Spatial Heterogeneity and Therapeutic Implications of Activated Telomere Maintenance Mechanisms in LMS.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="additional-info" className="content-section">
            <h2 className="section-title amber">Additional Resources</h2>
            <div className="content-panel amber">
              <p>
                Dr. Seth Pollack&apos;s Grant Presentation at CTOS: <a href="https://youtu.be/H-G45aHhwAA" {...ext}>Watch Video</a>
              </p>
              <p>
                <a href="https://leiomyosarcoma.info/wp-content/uploads/2020/05/LMS-CellPDX-Workgroup-1.pdf" {...ext}>Download LMS Cell &amp; PDX Workgroup Request</a>
              </p>
              <h3>Researchers Call to Action - Request for Data</h3>
              <p>
                <a href="https://leiomyosarcoma.info/2020/05/03/lms-international-reasearch-roundtable/" {...ext}>
                  LMS INTERNATIONAL RESEARCH ROUNDTABLE WORKGROUP No. 1: PDX/CELL LINE Models for LMS
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
