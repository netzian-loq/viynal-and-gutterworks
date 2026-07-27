import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import DesignCanvas from "@/components/DesignCanvas";
import Reveal from "@/components/motion/Reveal";
import { business } from "@/lib/business";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Design Canvas",
  description:
    "Browse color options against real completed projects from Vinyl and Gutterworks of Shelbyville, or scan your own home with Royal Building Products' AI-powered design tool.",
  alternates: { canonical: "/design-canvas" },
};

export default function DesignCanvasPage() {
  return (
    <div>
      <PageHero
        eyebrow="Design Canvas"
        title="Try On Colors & Styles"
        description="Pick one of our real completed projects and browse siding or gutter colors to get a feel for different looks."
        breadcrumbPath="/design-canvas"
      />

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <Reveal>
          <DesignCanvas projects={projects} />
        </Reveal>
      </section>

      <section className="bg-brand-navy-950 text-white">
        <Reveal className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-blue-500">
              Want to see YOUR home?
            </p>
            <h2 className="mt-2 text-2xl font-extrabold">
              Scan your own photo with Royal&apos;s AI design tool
            </h2>
            <p className="mt-3 max-w-2xl text-white/70">
              The tool above only works with our own completed projects. If
              you&apos;d like to upload a photo of your actual home and have
              AI technology (or Royal&apos;s design specialists) prepare it
              for a true custom visualization, use Royal Building
              Products&apos; free Design Canvas tool directly &mdash; it&apos;s
              the real, full-featured version of this idea, built by the
              manufacturer whose products we install.
            </p>
            <a
              href="https://wrbp.renoworks.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-blue-600 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-blue-500"
            >
              Try Royal&apos;s AI Design Tool
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </Reveal>
      </section>

      <Reveal className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <section>
          <h2 className="text-2xl font-extrabold text-brand-navy-900">
            Like what you see?
          </h2>
          <p className="mt-2 text-black/60">
            Call {business.phone} or request a free estimate and we&apos;ll
            help you turn it into reality.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={business.phoneHref}
              className="rounded-md bg-brand-blue-600 px-6 py-3 text-base font-bold text-white hover:bg-brand-blue-500"
            >
              Call {business.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-brand-navy-900/20 px-6 py-3 text-base font-bold text-brand-navy-900 hover:bg-brand-blue-50"
            >
              Request Free Estimate
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
