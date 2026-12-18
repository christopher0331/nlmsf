import Image from "next/image";
import Link from "next/link";
import { DONATE_FORM_HREF, DONATE_PAGE_URL } from "@/lib/giving-tuesday";

const FLYER_ALT =
  "Giving Tuesday. Join us this giving season as we give together. Save the date: Tuesday, December 1, 2026. To donate, visit NLMSF.org/donate. National Leiomyosarcoma Foundation.";

export default function GivingTuesdayLanding() {
  return (
    <main className="bg-white text-[#1a1a1a]">
      <section className="mx-auto max-w-[1100px] px-4 pt-4 md:px-6 md:pt-8">
        <Image
          src="/images/giving-tuesday/giving-tuesday-2026.png"
          alt={FLYER_ALT}
          width={1640}
          height={924}
          priority
          className="h-auto w-full"
          sizes="(min-width: 1100px) 1052px, 100vw"
        />
      </section>

      <section className="mx-auto mt-6 max-w-[1100px] px-4 md:px-6" aria-labelledby="giving-tuesday-cta">
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <div className="bg-[#32497E] px-6 py-10 text-white md:px-12 md:py-12">
            <p className="m-0 text-sm font-bold uppercase tracking-[0.16em] text-[#7fd3dc]">
              National Leiomyosarcoma Foundation
            </p>
            <h1 id="giving-tuesday-cta" className="mt-3 mb-0 text-4xl font-black tracking-tight text-white md:text-5xl">
              Giving <span className="text-[#FD2F41]">Tuesday</span>
            </h1>
            <p className="mt-5 mb-0 max-w-2xl text-lg leading-relaxed md:text-xl">
              Join Us This Giving Season As We Give Together.
            </p>
            <p className="mt-6 mb-1 text-sm font-bold uppercase tracking-wide">Save the date:</p>
            <p className="m-0 text-2xl font-black text-[#7fd3dc] md:text-3xl">Tuesday, December 1, 2026</p>
            <a
              href={DONATE_FORM_HREF}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#FD2F41] px-10 py-4 text-lg font-bold text-white no-underline shadow-lg transition hover:bg-[#e10600] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Donate
            </a>
          </div>

          <div className="bg-white px-6 py-6 md:px-12">
            <p className="m-0 text-base md:text-lg">
              <span className="font-bold tracking-wide">TO DONATE, VISIT: </span>
              <a href={DONATE_FORM_HREF} className="font-bold text-[#C47A2A] underline">
                NLMSF.ORG/DONATE
              </a>
            </p>
          </div>

          <div className="grid items-center gap-6 border-t border-[#d7eef1] bg-[#f3fbfc] px-6 py-8 md:grid-cols-[180px_1fr] md:px-12">
            <img
              src="/images/giving-tuesday/donate-qr.svg"
              alt="QR code that opens https://nlmsf.org/donate"
              width={180}
              height={180}
              className="h-auto w-[180px] bg-white"
            />
            <div>
              <h2 className="mt-0 mb-2 text-xl font-bold text-[#32497E]">Scan to open the donate page</h2>
              <p className="m-0 max-w-xl text-base leading-relaxed text-[#1a1a1a]">
                On a laptop, scan this code with your phone. It opens {DONATE_PAGE_URL.replace("https://", "")}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-12 md:px-12" aria-labelledby="giving-tuesday-mission">
        <h2 id="giving-tuesday-mission" className="mt-0 mb-4 text-2xl font-bold text-[#32497E] md:text-3xl">
          Our mission
        </h2>
        <div className="max-w-3xl space-y-4 text-base leading-relaxed text-[#333] md:text-lg">
          <p className="m-0">
            Providing education, support, research funding and advocacy for the Global LMS Community as we move forward in the quest for the cure.
          </p>
          <p className="m-0">
            To support the LMS patient, family, and caregiver community through education, information sharing, resource assistance, and 24/7 direct phone support.
          </p>
          <p className="m-0">
            To fund LMS-specific research that advances the field of study and accelerates research and clinical trial initiatives and treatment options.
          </p>
          <p className="m-0 font-semibold text-[#1a1a1a]">Supporting the LMS Community Since 1997.</p>
        </div>
        <p className="mt-6 mb-0 text-base leading-relaxed text-[#333]">
          Questions about a gift? Email Annie Achee at{" "}
          <a href="mailto:annieachee@aol.com" className="font-semibold text-[#6D1790] no-underline hover:underline">
            annieachee@aol.com
          </a>{" "}
          or call{" "}
          <a href="tel:+13037830924" className="font-semibold text-[#6D1790] no-underline hover:underline">
            303-783-0924
          </a>
          .
        </p>
        <p className="mt-6 mb-0 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold">
          <Link href="/mission/" className="text-[#32497E] no-underline hover:underline">
            Read our mission
          </Link>
          <Link href="/gift-of-giving/" className="text-[#32497E] no-underline hover:underline">
            Other ways to give
          </Link>
        </p>
      </section>
    </main>
  );
}
