"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

type FeaturedItem = {
  id: string;
  source: string;
  title: string;
  href: string;
  summary: string;
};

type Member = {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio: string[];
  featured?: FeaturedItem[];
};

const MARYAM_DUFFEY_PHOTO = "/images/board/maryam-duffey.jpg";
const CAROL_ROWE_PHOTO = "/images/board/carol-rowe.jpg";
const CHRIS_ROWE_PHOTO = "/images/board/chris-rowe.jpg";

function MemberInTheNews({
  items,
  withAnchor = false,
}: {
  items: FeaturedItem[];
  withAnchor?: boolean;
}) {
  return (
    <>
      {items.map((item) => (
        <aside
          key={item.id}
          id={withAnchor ? item.id : undefined}
          className="nlmsf-member-news"
        >
          <span className="nlmsf-member-news-label">In the News</span>
          <a
            href={item.href}
            className="nlmsf-member-news-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.source} “{item.title}”
          </a>
          <p>{item.summary}</p>
        </aside>
      ))}
    </>
  );
}

export default function OurBoardClient() {
  const medicalBoardMembers = useMemo<Member[]>(
    () => [
      {
        id: "winan-van-houdt",
        name: "Winan van Houdt, M.D.",
        role:
          "Surgical Oncologist\nNetherlands Cancer Institute / Antoni van Leeuwenhoek Hospital\nAmsterdam, Netherlands",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2025/12/Winan-van-Houdt.png",
        bio: [
          "Dr. van Houdt specializes in surgery for limb, trunk, retroperitoneal, and intra-abdominal sarcomas. He leads multiple international research projects dedicated to advancing sarcoma care and improving patient outcomes worldwide.",
        ],
      },
      {
        id: "arun-singh",
        name: "Arun Singh, M.D.",
        role:
          "Sarcoma Medical Oncologist\nUCLA Jonsson Comprehensive Cancer Center\nLos Angeles, CA",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2025/12/Arun-Singh.png",
        bio: [
          "Dr. Singh treats patients with bone and soft tissue sarcomas and conducts clinical trials on novel therapies and mechanisms of disease at one of the leading sarcoma programs in the United States.",
        ],
      },
      {
        id: "matthew-ingham",
        name: "Matthew Ingham, M.D.",
        role:
          "Sarcoma Medical Oncologist\nNYU Perlmutter Cancer Center\nNew York, NY",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2025/12/Matt-Ingham.png",
        bio: [
          "Dr. Ingham specializes in the clinical care and translational research of sarcomas and connective tissue malignancies, bridging cutting-edge science with direct patient care.",
        ],
      },
      {
        id: "suzanne-george",
        name: "Suzanne George, M.D.",
        role:
          "Chief, Division of Sarcoma\nSenior Physician\nAssociate Professor of Medicine, Harvard Medical School\nDana-Farber Cancer Institute\nNLMSF - SPAGN International LMS Research Roundtable",
        imageUrl: "/images/susan_george.png",
        bio: [
          "Dr. George is a leading sarcoma medical oncologist and Chief of the Division of Sarcoma at Dana-Farber Cancer Institute. She is an Associate Professor of Medicine at Harvard Medical School and a Senior Physician dedicated to advancing sarcoma research and patient care.",
        ],
      },
      {
        id: "alessandra-maleddu",
        name: "Alessandra Maleddu, M.D.",
        role:
          "Sarcoma Medical Oncologist\nAnschutz Medical Center\nUniversity of Colorado Health Sciences\nAurora, CO",
        imageUrl: "https://staging5.nlmsf.org/wp-content/uploads/2024/03/Maleddu-Photo.jpg",
        bio: [
          "Dr. Maleddu is a sarcoma medical oncologist at the Anschutz Medical Center, University of Colorado Health Sciences, specializing in the treatment and research of soft tissue sarcomas including leiomyosarcoma.",
        ],
      },
    ],
    [],
  );

  const leadershipMembers = useMemo<Member[]>(
    () => [
      {
        id: "annie-achee",
        name: "Annie Achee",
        role: "President and Research Liaison",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2021/01/AnnieAchee.jpg",
        bio: [
          "Prior to becoming President of the National Leiomyosarcoma Foundation in 2015 and a caregiver for the survivorship of Dr. Mitchell D. Achee, from a Leiomyosarcoma Diagnosis in 2011, I was the Personnel Officer for the Federal Highway Administration (FHA), Dept. of Transportation, overseeing 6 regions from the Denver Region 8 / Central Federal Lands Division of FHA.",
          "Since 2012: I am devoted to the mission and goals of the National Leiomyosarcoma Foundation, having launched the International Leiomyosarcoma Research Roundtable in 2018. The Roundtable membership is now reaching 130.",
          "My goal is to continue the necessary focus of providing resource support through patient-centric programs and initiatives to promote support and advocacy within the LMS Community. I am also committed to the Sarcoma Research Community — to always stand and be ready to provide the support requested of the researchers who are the Heroes Among Us, while the Patient/Family community are the Champions of Hope in survivorship.",
          "Launched the Patient-Family Advocacy Sarcoma Think Tank Roundtable Initiative and the Clinical Trials Patient-Family Perspectives Network.",
          "Co-founder of the Sarcoma Coalition of 30+ sarcoma organizations (www.sarcomacoalition.us) and a Member of the NIH/NCI Sarcoma Steering Committee and the NCI Patient Advocacy Committee; a member of the following oncology organizations: Connective Tissue Oncology Society (CTOS), American Society of Clinical Oncologists (ASCO), European Society of Medical Oncologists (ESMO), American Association of Cancer Research (AACR), ECOG-ACIN, HAYSTACK Foundation, National Rare Diseases Organization (NORD) / Rare Cancer Coalition, and a Member of the Colorado Survivorship Taskforce of the Colorado Cancer Coalition.",
          "Patient Advocacy member of the Seattle Cancer Consortium (FH/UW/SCH) monthly seminar series.",
        ],
        featured: [
          {
            id: "annie-achee-in-the-news",
            source: "Global Genes",
            title: "Rare Leader",
            href: "https://globalgenes.org/blog/rare-leader-annie-achee-president-of-the-national-leiomyosarcoma-foundation/",
            summary:
              "Global Genes featured Annie Achee in its March 22, 2018 Rare Leader series. She describes becoming involved after her husband's 2011 leiomyosarcoma diagnosis, and how the foundation educates and supports patients, families, and caregivers while funding and partnering on research.",
          },
        ],
      },
    ],
    [],
  );

  const treasuryMembers = useMemo<Member[]>(
    () => [
      {
        id: "rita-pecuch",
        name: "Rita Pecuch",
        role: "NLMSF Treasurer",
        imageUrl: "/images/Rita_Pecuch.png",
        bio: [
          "Rita Pecuch is a Senior Data Configuration Engineer in Data Configuration Engineering within Testing, Innovation & Data Enablement (TIDE) at Takeda Pharmaceuticals Company Limited.",
        ],
      },
    ],
    [],
  );

  const medicalLeadershipMembers = useMemo<Member[]>(
    () => [
      {
        id: "mitchell-achee",
        name: "Mitchell D. Achee, M.D.",
        role: "Medical Director",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2024/09/Mitch-Achees-Photo-.jpg",
        bio: [
          "An LMS survivor, diagnosed in 2011. A retired Board Certified Diagnostic Radiologist in practice for 40 years.",
          'I wish to "pay it forward" to the LMS Community through assisting in answering general questions about the disease and explaining the results of a patient\'s imaging studies to help the patient and their family have a better understanding of their disease, and thereby be able to ask the right questions of their sarcoma care team.',
          "Dr. Achee is a member of the following oncology organizations: Connective Tissue Oncology Society (CTOS), American Society of Clinical Oncologists (ASCO), European Society of Medical Oncologists (ESMO), American Association of Cancer Research (AACR), ECOG-ACIN.",
        ],
      },
    ],
    [],
  );

  const directorMembers = useMemo<Member[]>(
    () => [
      {
        id: "maryam-duffey",
        name: "Maryam Manteghi Duffey",
        role: "Director",
        imageUrl: MARYAM_DUFFEY_PHOTO,
        bio: [
          "Maryam Manteghi Duffey is a global business executive with more than three decades of experience in supply chain, global trade, logistics, and operations across multiple industries, including healthcare. A graduate of Clemson University and a licensed U.S. Customs Broker since 1995, she has built her career leading complex global organizations, addressing systemic challenges, and driving organizational transformation.",
          "Her commitment to sarcoma advocacy is deeply personal. In December 2019, her best friend and chosen sister of forty-one years, Jacqui O'Neal, was diagnosed with retroperitoneal leiomyosarcoma. For more than two years, Maryam served as Jacqui's caregiver and patient advocate, confronting the complexities of the healthcare system, insurance barriers, access to specialists, and the pursuit of treatment options in the United States and internationally. Jacqui passed away in March 2022.",
          "Having experienced healthcare from both the inside as an executive and the outside as a caregiver and patient advocate, Maryam brings a distinctive perspective to the challenges patients and families face. Caring for loved ones and witnessing profound differences in the care they received have shaped her commitment to patient education, informed self-advocacy, and healthcare equity.",
          "As a first-generation American and the daughter of immigrants, Maryam is also deeply committed to reaching underserved communities and addressing the cultural, linguistic, and systemic barriers that can prevent patients from receiving the care they need.",
          "In fulfillment of a promise she made to Jacqui, Maryam has written a memoir about their journey through leiomyosarcoma, a story of friendship, love, and advocacy that also explores the striking differences in care she witnessed through the experiences of her mother and mother-in-law. She has also developed a comprehensive educational guide to help sarcoma patients and caregivers understand their options, make informed decisions, and become more effective advocates for their care.",
          "As she begins her involvement with the National Leiomyosarcoma Foundation, Maryam is eager to bring her professional expertise and personal experience to efforts that expand community outreach, strengthen patient advocacy, and advance equitable access to care. Her goal is to help ensure that every patient, regardless of background or circumstance, is seen, heard, informed, and empowered to pursue the care they deserve.",
          "Maryam resides in Greenville, South Carolina, with her husband and daughter.",
        ],
      },
      {
        id: "carol-rowe",
        name: "Carol Rowe",
        role: "Director",
        imageUrl: CAROL_ROWE_PHOTO,
        bio: [
          "Carol Rowe joins the National Leiomyosarcoma Foundation (NLMSF) Board of Directors, bringing a personal dedication to patient advocacy combined with corporate technical leadership and NFP board governance experience. Diagnosed with Uterine Leiomyosarcoma (ULMS) in 2014, Carol navigated a seven-year recurrence-free period followed by advanced treatments. As a proud parent of four adult children, she felt a powerful calling to give back, investing her energy and firsthand patient perspective into the NLMSF.",
          "Professionally, Carol built a successful career in the food and beverage industry. She spent many years at PepsiCo in technical roles focused on project management, data-driven strategy, and cross-functional leadership before establishing a robust independent consulting practice.",
          "Carol also brings experience in NFP board governance, fiduciary responsibility, and strategic oversight. Her background includes serving as Chairman of a Christian preschool board and sitting on the boards of Sarcoma Strands and BYFS, a youth mental health organization. She is excited to bridge her professional skills and personal journey to advance support and hope for the LMS community.",
        ],
      },
      {
        id: "chris-rowe",
        name: "Chris Rowe",
        role: "Director",
        imageUrl: CHRIS_ROWE_PHOTO,
        bio: [
          "Chris Rowe joins the National Leiomyosarcoma Foundation (NLMSF) Board of Directors, bringing a wealth of experience from a career of leadership positions in the consumer-packaged goods industry. He retired from Mars, Inc. as Global Vice President of Research & Development after a more than 30-year career working on some of the world's most beloved consumer brands - Gatorade, Wrigley, M&M's, Snickers and Skittles. More recently, he joined the McKinsey Senior Advisor program providing strategic advising to its corporate clients. He also serves on the board of directors of small companies in the consumer goods space. During his career journey he lived and worked in Russia, Germany and the United Kingdom in addition to the United States.",
          "Chris' LMS journey began when his wife Carol, who is also joining the NLMSF board, was diagnosed with Uterine LMS in 2014. Over the last twelve years, they have navigated her care journey across numerous surgeries and lines of treatment. Chris and Carol are the proud parents of four adult children - Allison, Abby, Evan and Ella. They split their time between Barrington, Illinois and Savannah, Georgia.",
          "Chris was inspired to join the board to bring his professional experience to help the foundation continue to thrive and achieve its ambitious vision for the future. He looks forward to working with the board to continue advancing care for LMS patients and their families.",
        ],
      },
    ],
    [],
  );

  const outreachMembers = useMemo<Member[]>(
    () => [
      {
        id: "alex-aguilera",
        name: "Alex Aguilera",
        role: "Community Outreach",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2025/06/Alex-Aguilera.jpeg",
        bio: [
          "I am a dedicated professional with a diverse background in technology and community engagement, currently contributing to innovative projects at Deloitte. With a passion for leveraging technology for positive impact, I am honored to serve as a Board Member of the NLMSF, where I support the sarcoma community through advocacy, education, and research initiatives.",
          "I am actively engaged in thought leadership, having discussed advancements in agriculture autonomy on The Road to Autonomy® podcast and contributed to impactful initiatives like Yes San Francisco in collaboration with the World Economic Forum, Deloitte, Salesforce, and The San Francisco Chamber of Commerce.",
          'My message to the sarcoma community is one of resilience and collaboration: "Together, we can drive meaningful change and inspire hope through action."',
        ],
      },
      {
        id: "dale-ayscue",
        name: "Dale Ayscue",
        role: "Community Outreach",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2022/07/asy-284x300.jpg",
        bio: [
          "I am a survivor of sarcoma for the past 13 years. I also have a FB group - Sarcoma (Cancer) Awareness to help others and pay it forward, and now as a Board Member of the NLMSF, I feel even more empowered to support patients and their families.",
          "I have appreciated the NLMSF's approach and professional integrity in the work being done for support, education, and research on behalf of the sarcoma community and I am happy to be a part.",
          "I am still employed, and I am a grandfather of 2 granddaughters. I am also an amputee of my left leg because of sarcoma cancer.",
          '"Hope is the only thing stronger than fear." is my message to all.',
        ],
      },
      {
        id: "david-boles",
        name: "David Boles",
        role: "Community Outreach",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2022/02/Selfie-300x233.jpg",
        bio: [
          "As the husband of a recently deceased ULMS patient, I can think of no better way to honor my wife than to support the work of NLMSF. After receiving a diagnosis with LMS, you are literally in for the fight of your life.",
          "Most of us do not have a medical background, but need to get up-to-speed quickly to make good choices for treatments that will increase chances for survival. That is where this group can help.",
          "Then, there is the emotional side to treatments. Side effects, reactions and appointments place an enormous amount of stress on the patient and caregiver. Reading the medical disclosure for treatments can be overwhelming. You need someone who hears your concerns and provides some first-hand experience.",
          "You will be told everyone is different. That is true, but you still need a sense for what lies ahead, what to look for and where to turn for help. I have joined the NLMSF to support their mission and purpose - I believe in their genuine efforts to help others through comprehensive websites, newsletters, patient programs and more.",
        ],
      },
      {
        id: "sharon-gorrell",
        name: "Sharon Gorrell",
        role: "Advocacy",
        imageUrl: "/images/sharon-bio.jpg",
        bio: [
          "Sharon began her career in government affairs in 2001 as a state and local government lobbyist in the real estate industry. Throughout her career she grew into working on federal issues in both real estate and finance in the capacities of policy analyst and advisor. Her current focus is industry and government affairs in banking and housing finance.",
          "In 2024, Sharon discovered she had uterine leiomyosarcoma and like most with that diagnosis, she had no idea what that was. It was then that she took her research, analytic, and advocacy skills to begin working for herself to understand this disease. She discovered that the rarity of the disease requires a person to understand it themselves and build a team that can support you and get you the best care. That includes raising awareness of LMS and making sure decision makers in the public sector understand the need for research and funding to find effective treatment and cures.",
          "She also is a woman of faith that knows God is in total control and there are no accidents. She hopes she can bring her skills to NLMSF and give voice to those that are suffering with this disease while guiding the organization in creating an effective advocacy strategy that includes leveraging the larger sarcoma community that knows healthcare policy and has strong relationships on Capitol Hill.",
        ],
      },
      {
        id: "jim-matthews",
        name: "Jim Matthews",
        role: "Community Awareness Coordinator",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2021/01/JimMatthews-300x300.jpg",
        bio: [
          "I hail from New Jersey, and am a graduate in Economics from Seton Hall University. I am long time survivor, having been diagnosed in 1996 and treated at Memorial Sloan Kettering in NY. I was one of the original members of the National Leiomyosarcoma Foundation, having attend their first HugFest in Lancaster, PA.",
          "I am blessed with a loving family and blessed to be affiliated with the NLMSF.",
          "I believe in the goodness of my fellow board members and want to help the LMS Community through collaborative Foundation support and advocacy in to honor the legacy of Mr. Edmund Hoag and his board members - carrying on their original mission of supporting the LMS patients and their families.",
        ],
      },
      {
        id: "michele-przypyszny",
        name: "Michele Przypyszny",
        role: "Community Outreach",
        imageUrl: "/images/michelle_board_photo.png",
        bio: [
          "With more than 25 years of experience in nonprofit management and fundraising, Michele is a forward thinking leader who loves to bring people together for a common cause, and has always believed that you can make the impossible possible.",
          "My mission in life has always been about helping others as well as living life to the fullest, which I learned from my friends and family who have been affected by cancer. Having worked for Young Survival Coalition, Leukemia & Lymphoma Society, Children's Tumor Foundation, and now Pink Aid, my passion, personally and professionally, has been in the life sciences and health care sector, helping to raise money for research and awareness of cancer and rare diseases.",
          "Having been diagnosed with LMS in November of 2024, and currently on maintenance therapy, I am looking forward to paying it forward to help others diagnosed with this disease.",
        ],
      },
      {
        id: "christina-raicevich",
        name: "Christina Raicevich",
        role: "Community Outreach",
        imageUrl: "/images/christina_profile_pic.jpeg",
        bio: [
          "Born and raised in Michigan, where I spend half the year, and a Florida snowbird in the winter months. I'm a 20-year survivor of thyroid cancer and an 18-year survivor of uterine LMS. The University of Michigan has played a vital role in my journey and survival.",
          "I believe strongly in the power of second opinions and staying informed with the latest research, especially when it comes to uterine LMS. Every new day is a blessing—one I cherish with my family and use to support and uplift others navigating their own cancer journeys.",
        ],
      },
      {
        id: "chandalyn-williams",
        name: "Chandalyn Williams",
        role: "Community Outreach",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2021/02/BM-300x300.jpg",
        bio: [
          "Chandalyn Williams is a highly motivated and experienced executive professional, regarded for her ability to deliver outstanding results with the highest degree of expertise and professionalism.",
          "She holds a Bachelor of Arts degree in Business Administration and Communication Management from Jones International University, graduating Cum Laude; a Master of Business Administration from Texas Woman's University and; is currently within one year of completing her Doctorate of Business Administration at Trident International University.",
          "Chandalyn has served as an inpatient volunteer with M. D. Anderson Cancer Center, advocated on public platforms such as Rare Disease Day at the Texas State Capitol and led annual 5K Run/Walks for over nine years in support of Leiomyosarcoma (LMS) Cancer research.",
          '"When my mother, Cynthia Solomon Holmes, was diagnosed on April 8, 2010 with Leiomyosarcoma (LMS) after visiting her doctor for a persistent cough, I was not prepared for how my world as I knew it would be turned upside down. Watching my mother fight this disease with the strength and vigor I knew to be her was an overwhelmingly painful experience. I felt physically helpless – but I knew how to pray. For her, my family and me. Following only a three-month battle with this dragon, my mother succumbed to the disease, passing away at the age of 52. I vowed to turn my personal tragedy into something that could be triumph for others who are faced with this disease through the creation of The Cynthia Solomon Holmes Foundation. I pray that through my efforts, individuals are inspired to support those battling this disease and in the daily fight for their right to live!" ~ Chandalyn Williams',
        ],
      },
    ],
    [],
  );

  const supportMembers = useMemo<Member[]>(
    () => [
      {
        id: "christopher-hancock",
        name: "Christopher Hancock",
        role: "Technology Coordinator",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2021/01/chrisHeadshot-300x300.png",
        bio: [
          "Owner of Reactiv Labs.",
          "My early days as a Marine Corps machine gunner instilled resilience, precision, and a collaborative mindset that inform my work today.",
          "For the past two years, I've served on the board of the National Leiomyosarcoma Foundation. My journey began in 2018 when my late mother, Shannen Shapiro - after bravely battling LMS - introduced me to Annie Achee, NLMSF's president. Working alongside Annie and Mitch, whose tireless dedication fuels the mission's success, I'm committed to driving real change for everyone affected by this disease.",
          "Outside of Reactiv Labs and NLMSF, I'm a father to two daughters, ages 7 and 4, and a lifelong learner, always exploring new ways technology can create positive impact.",
        ],
      },
      {
        id: "kelly-murphy",
        name: "Kelly Murphy",
        role: "Technical Advisor",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2025/08/kelly_murphy-1-scaled.jpeg",
        bio: [
          "At 34, while building a career as a data scientist with a passion for discovery, I was diagnosed with retroperitoneal leiomyosarcoma. Since then, I have endured surgery, radiation, chemotherapy, and the loss of my ability to have children, but I refuse to let this disease take my purpose.",
          "Together with my partner, I founded Light in the Dark, an AI-driven effort to uncover new treatments and bring hope to others facing LMS. Partnering with NLMSF is the first step in turning this vision into reality.",
          "My journey has been painful and turbulent, yet it has ignited an unshakable resolve: to fight not only for my life but for every life touched by this disease. I am determined to ensure no one walks this road alone and to help light the path toward a cure.",
        ],
      },
      {
        id: "taylor-tomlinson",        name: "Taylor Tomlinson",
        role: "Technical Advisor",
        imageUrl: "https://media.nlmsf.org/wp-content/uploads/2025/09/taylor-tomlinson.webp",
        bio: [
          "Taylor brings more than a decade of digital marketing leadership at top global commercial real estate and investment management firms, where she has shaped strategic, data-driven campaigns from concept through execution.",
          "As a digital marketing operations leader, she blends advanced analytics, agile methodologies, and seamless technology integration to drive measurable gains in lead generation, asset visibility, and investor engagement.",
          "Throughout her career, Taylor has spearheaded digital transformation efforts—streamlining marketing processes, modernizing tech stacks, and establishing robust performance-measurement frameworks.",
          "She holds a Bachelor's degree from the University of Michigan and completed coursework at the University of Chicago Booth School of Business.",
          "Taylor's advocacy is deeply personal: after her mother, Terri Obos Danahey, lost her eight-year battle with leiomyosarcoma in 2025, Taylor dedicates her skills and expertise to furthering the mission of the National Leiomyosarcoma Foundation - honoring her mother's legacy by advancing research, awareness, and support.",
        ],
      },
    ],
    [],
  );

  const [activeMember, setActiveMember] = useState<Member | null>(null);

  const closeModal = useCallback(() => {
    setActiveMember(null);
    document.body.style.overflow = "";
  }, []);

  const openModal = useCallback((member: Member) => {
    setActiveMember(member);
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (!activeMember) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeMember, closeModal]);

  return (
    <div className="our-board-page">
      <div className="nlmsf-hero-section">
        <div className="nlmsf-hero-container">
          <div className="nlmsf-hero-content">
            <span className="nlmsf-resource-tag">Meet Our Team</span>

            <h1 className="nlmsf-hero-title">Our Board</h1>

            <div className="nlmsf-hero-description">
              <p>
                The National Leiomyosarcoma Foundation consists of dedicated
                volunteer Board members who are fully committed to upholding the
                foundation&apos;s vision and mission.
              </p>
              <p>
                Our Board members are here to serve patients, families, and
                caregivers. They are dedicated to addressing your questions and
                providing timely assistance when needed. Their primary focus
                remains advocating for and representing the LMS community&apos;s
                interests.
              </p>
              <p>
                Each Board member has a personal connection to LMS, whether
                through their own experience as a survivor or as a family member
                supporting a loved one through their journey with this rare
                cancer.
              </p>
            </div>

            <h2 className="nlmsf-hero-title">Our Global Priorities</h2>
            <ul className="priorities">
              <li>
                Support Patients, Families, Caregivers through
                <ul>
                  <li>Strong Advocacy</li>
                  <li>Comprehensive Education</li>
                  <li>Resource Assistance</li>
                </ul>
              </li>
              <li>
                Build Community Awareness and Engagement to garner support for
                Research
              </li>
              <li>
                Collaborate with the global research community to advance and
                accelerate:
                <ul>
                  <li>Clinical trials</li>
                  <li>Treatment Options</li>
                </ul>
              </li>
              <li>
                Partner with organizations and foundations to address the LMS
                community&apos;s unmet needs.
              </li>
              <li>
                Strive to improve patient outcomes by meeting the challenges of
                the LMS diagnosis and treatment journey-enhancing quality of
                life and survivorship.
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="nlmsf-content-section">
        <div className="nlmsf-content-container our-board-layout">
          <aside className="nlmsf-sidebar">
            <div className="nlmsf-sidebar-container">
              <div className="nlmsf-sidebar-navigation">
                <h3 className="nlmsf-sidebar-title">Medical Board Members</h3>
                <ul className="nlmsf-sidebar-nav-list">
                  {medicalBoardMembers.map((member) => (
                    <li key={member.id}>
                      <a
                        href={`#${member.id}`}
                        className="nlmsf-sidebar-link nlmsf-sidebar-link-leadership"
                      >
                        {member.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="nlmsf-sidebar-container">
              <div className="nlmsf-sidebar-navigation">
                <h3 className="nlmsf-sidebar-title">Our Board Members</h3>

                <h4 className="nlmsf-category-title nlmsf-category-title-leadership">
                  Leadership
                </h4>
                <ul className="nlmsf-sidebar-nav-list">
                  <li>
                    <a
                      href="#annie-achee"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-leadership"
                    >
                      Annie Achee
                    </a>
                  </li>
                </ul>

                <h4 className="nlmsf-category-title nlmsf-category-title-treasury">
                  Treasury
                </h4>
                <ul className="nlmsf-sidebar-nav-list">
                  <li>
                    <a
                      href="#rita-pecuch"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-treasury"
                    >
                      Rita Pecuch
                    </a>
                  </li>
                </ul>

                <h4 className="nlmsf-category-title nlmsf-category-title-medical">
                  Medical
                </h4>
                <ul className="nlmsf-sidebar-nav-list">
                  <li>
                    <a
                      href="#mitchell-achee"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-medical"
                    >
                      Mitchell D. Achee, M.D.
                    </a>
                  </li>
                </ul>

                <h4 className="nlmsf-category-title nlmsf-category-title-director">
                  Directors
                </h4>
                <ul className="nlmsf-sidebar-nav-list">
                  <li>
                    <a
                      href="#maryam-duffey"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-director"
                    >
                      Maryam Manteghi Duffey
                    </a>
                  </li>
                  <li>
                    <a
                      href="#carol-rowe"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-director"
                    >
                      Carol Rowe
                    </a>
                  </li>
                  <li>
                    <a
                      href="#chris-rowe"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-director"
                    >
                      Chris Rowe
                    </a>
                  </li>
                </ul>

                <h4 className="nlmsf-category-title nlmsf-category-title-outreach">
                  Community Outreach
                </h4>
                <ul className="nlmsf-sidebar-nav-list">
                  <li>
                    <a
                      href="#alex-aguilera"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-outreach"
                    >
                      Alex Aguilera
                    </a>
                  </li>
                  <li>
                    <a
                      href="#dale-ayscue"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-outreach"
                    >
                      Dale Ayscue
                    </a>
                  </li>
                  <li>
                    <a
                      href="#david-boles"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-outreach"
                    >
                      David Boles
                    </a>
                  </li>
                  <li>
                    <a
                      href="#sharon-gorrell"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-outreach"
                    >
                      Sharon Gorrell
                    </a>
                  </li>
                  <li>
                    <a
                      href="#jim-matthews"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-outreach"
                    >
                      Jim Matthews
                    </a>
                  </li>
                  <li>
                    <a
                      href="#christina-raicevich"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-outreach"
                    >
                      Christina Raicevich
                    </a>
                  </li>
                  <li>
                    <a
                      href="#chandalyn-williams"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-outreach"
                    >
                      Chandalyn Williams
                    </a>
                  </li>
                </ul>

                <h4 className="nlmsf-category-title nlmsf-category-title-support">
                  Support &amp; Services
                </h4>
                <ul className="nlmsf-sidebar-nav-list">
                  <li>
                    <a
                      href="#christopher-hancock"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-support"
                    >
                      Christopher Hancock
                    </a>
                  </li>
                  <li>
                    <a
                      href="#kelly-murphy"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-support"
                    >
                      Kelly Murphy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#taylor-tomlinson"
                      className="nlmsf-sidebar-link nlmsf-sidebar-link-support"
                    >
                      Taylor Tomlinson
                    </a>
                  </li>
                </ul>
              </div>

              <div className="nlmsf-resources">
                <h4 className="nlmsf-resources-title">Additional Resources</h4>
                <ul className="nlmsf-resources-list">
                  <li>
                    <Link
                      href="/resources/community-support"
                      className="nlmsf-resources-link"
                    >
                      Community Support Groups
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/resources/clinical-trials"
                      className="nlmsf-resources-link"
                    >
                      Clinical Trials Information
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/resources/patient-resources"
                      className="nlmsf-resources-link"
                    >
                      Patient Resources
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>

          <div className="nlmsf-board-content">
            <div className="medical-board-header">
              <h2>Medical Board</h2>
              <p>
                World-renowned sarcoma experts who guide our research priorities
                and ensure clinical accuracy
              </p>
            </div>

            <div className="nlmsf-members-grid medical-board-grid">
              {medicalBoardMembers.map((member) => (
                <div
                  key={member.id}
                  id={member.id}
                  className="nlmsf-member-grid-card nlmsf-member-medical"
                >
                  <Image
                    src={member.imageUrl}
                    alt={member.name}
                    className="nlmsf-member-image"
                    width={240}
                    height={240}
                  />
                  <h3 className="nlmsf-member-name">{member.name}</h3>
                  <p className="nlmsf-member-role">
                    {member.role.split("\n").map((line, index) => (
                      <span key={`${member.id}-role-${index}`}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </p>
                  <button
                    className="nlmsf-read-more nlmsf-read-more-medical"
                    onClick={() => openModal(member)}
                    type="button"
                  >
                    Read Full Bio
                  </button>
                </div>
              ))}
            </div>

            <div className="board-section-header">
              <h2>Our Board</h2>
            </div>

            <div className="nlmsf-testimonial-section nlmsf-section-leadership">
              <h3 className="nlmsf-section-title">Leadership</h3>
              <div className="nlmsf-members-grid">
                {leadershipMembers.map((member) => (
                  <div
                    key={member.id}
                    id={member.id}
                    className="nlmsf-member-grid-card nlmsf-member-leadership"
                  >
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      className="nlmsf-member-image"
                      width={240}
                      height={240}
                    />
                    <h3 className="nlmsf-member-name">{member.name}</h3>
                    <p className="nlmsf-member-role">{member.role}</p>
                    {member.featured ? (
                      <MemberInTheNews items={member.featured} withAnchor />
                    ) : null}
                    <button
                      className="nlmsf-read-more nlmsf-read-more-leadership"
                      onClick={() => openModal(member)}
                      type="button"
                    >
                      Read Full Bio
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="nlmsf-testimonial-section nlmsf-section-treasury">
              <h3 className="nlmsf-section-title">Treasury</h3>
              <div className="nlmsf-members-grid">
                {treasuryMembers.map((member) => (
                  <div
                    key={member.id}
                    id={member.id}
                    className="nlmsf-member-grid-card nlmsf-member-treasury"
                  >
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      className="nlmsf-member-image"
                      width={240}
                      height={240}
                    />
                    <h3 className="nlmsf-member-name">{member.name}</h3>
                    <p className="nlmsf-member-role">{member.role}</p>
                    <button
                      className="nlmsf-read-more nlmsf-read-more-treasury"
                      onClick={() => openModal(member)}
                      type="button"
                    >
                      Read Full Bio
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="nlmsf-testimonial-section nlmsf-section-medical">
              <h3 className="nlmsf-section-title">Medical</h3>
              <div className="nlmsf-members-grid">
                {medicalLeadershipMembers.map((member) => (
                  <div
                    key={member.id}
                    id={member.id}
                    className="nlmsf-member-grid-card nlmsf-member-medical"
                  >
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      className="nlmsf-member-image"
                      width={240}
                      height={240}
                    />
                    <h3 className="nlmsf-member-name">{member.name}</h3>
                    <p className="nlmsf-member-role">{member.role}</p>
                    <button
                      className="nlmsf-read-more nlmsf-read-more-medical"
                      onClick={() => openModal(member)}
                      type="button"
                    >
                      Read Full Bio
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="nlmsf-testimonial-section nlmsf-section-director">
              <h3 className="nlmsf-section-title">Directors</h3>
              <div className="nlmsf-members-grid">
                {directorMembers.map((member) => (
                  <div
                    key={member.id}
                    id={member.id}
                    className="nlmsf-member-grid-card nlmsf-member-director"
                  >
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      className="nlmsf-member-image"
                      width={240}
                      height={240}
                    />
                    <h3 className="nlmsf-member-name">{member.name}</h3>
                    <p className="nlmsf-member-role">{member.role}</p>
                    <button
                      className="nlmsf-read-more nlmsf-read-more-director"
                      onClick={() => openModal(member)}
                      type="button"
                    >
                      Read Full Bio
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="nlmsf-testimonial-section nlmsf-section-outreach">
              <h3 className="nlmsf-section-title">Community Outreach</h3>
              <div className="nlmsf-members-grid">
                {outreachMembers.map((member) => (
                  <div
                    key={member.id}
                    id={member.id}
                    className="nlmsf-member-grid-card nlmsf-member-outreach"
                  >
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      className="nlmsf-member-image"
                      width={240}
                      height={240}
                    />
                    <h3 className="nlmsf-member-name">{member.name}</h3>
                    <p className="nlmsf-member-role">{member.role}</p>
                    <button
                      className="nlmsf-read-more nlmsf-read-more-outreach"
                      onClick={() => openModal(member)}
                      type="button"
                    >
                      Read Full Bio
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="nlmsf-testimonial-section nlmsf-section-support">
              <h3 className="nlmsf-section-title">Support &amp; Services</h3>
              <div className="nlmsf-members-grid">
                {supportMembers.map((member) => (
                  <div
                    key={member.id}
                    id={member.id}
                    className="nlmsf-member-grid-card nlmsf-member-support"
                  >
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      className="nlmsf-member-image"
                      width={240}
                      height={240}
                    />
                    <h3 className="nlmsf-member-name">{member.name}</h3>
                    <p className="nlmsf-member-role">{member.role}</p>
                    <button
                      className="nlmsf-read-more nlmsf-read-more-support"
                      onClick={() => openModal(member)}
                      type="button"
                    >
                      Read Full Bio
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`nlmsf-modal${activeMember ? " active" : ""}`}>
        <div className="nlmsf-modal-content">
          <button
            className="nlmsf-modal-close"
            aria-label="Close"
            onClick={closeModal}
            type="button"
          >
            ×
          </button>
          <div className="nlmsf-modal-header">
            <h2 id="modal-member-name">
              {activeMember ? activeMember.name : ""}
            </h2>
            <div className="nlmsf-modal-title" id="modal-member-title">
              {activeMember
                ? activeMember.role.split("\n").map((line, index) => (
                    <span key={`modal-role-${index}`}>
                      {line}
                      <br />
                    </span>
                  ))
                : null}
            </div>
          </div>
          <div className="nlmsf-modal-body" id="modal-member-content">
            {activeMember
              ? activeMember.bio.map((paragraph, index) => (
                  <p key={`${activeMember.id}-bio-${index}`}>{paragraph}</p>
                ))
              : null}
            {activeMember?.featured ? (
              <MemberInTheNews items={activeMember.featured} />
            ) : null}
          </div>
        </div>
        <button
          className="nlmsf-modal-backdrop"
          aria-hidden="true"
          onClick={closeModal}
          type="button"
        />
      </div>
    </div>
  );
}
