import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import Faq from "@/components/Faq";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Replacement Windows",
  description:
    "Ellison replacement windows installed in Shelbyville, TN. Backed by a Limited Lifetime Window and Door Warranty.",
  alternates: { canonical: "/replacement-windows" },
};

const faqItems = [
  {
    question: "How do I know if I need replacement windows or just repairs?",
    answer:
      "Common signs it's time to replace rather than repair include drafts you can feel around the frame, windows that are difficult to open or stay open, visible condensation between panes, and noticeably higher heating or cooling bills. We'll give you an honest assessment during your free estimate.",
  },
  {
    question: "How long does window replacement take?",
    answer:
      "Most homes with a typical number of windows are completed in one to two days. Larger projects or custom sizes may take a bit longer — we'll walk you through the timeline before work starts.",
  },
  {
    question: "Will new windows actually lower my energy bills?",
    answer:
      "Ellison's modern glass and frame technology is designed to reduce drafts and heat transfer compared to older single-pane or worn-out windows, which typically shows up as a noticeable improvement in comfort and energy use.",
  },
  {
    question: "What's covered under the Ellison warranty?",
    answer:
      "Ellison's Limited Lifetime Window and Door Warranty covers manufacturer defects in materials and workmanship for as long as you own your home.",
  },
];

const features = [
  {
    title: "Energy Efficient",
    description:
      "Modern glass and frame technology helps keep utility bills down year-round.",
  },
  {
    title: "Low Maintenance",
    description:
      "Durable vinyl frames that won't rot, peel, or need repainting.",
  },
  {
    title: "Lifetime Warranty",
    description:
      "Backed by Ellison's Limited Lifetime Window and Door Warranty.",
  },
];

export default function ReplacementWindowsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Replacement Windows"
        title="Ellison Replacement Windows"
        description="Energy-efficient, low-maintenance windows installed by your Shelbyville, TN home improvement pros."
        breadcrumbPath="/replacement-windows"
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center">
        <Reveal direction="left">
          <h2 className="text-2xl font-extrabold text-brand-navy-900">
            Trusted Windows, Installed Right
          </h2>
          <p className="mt-4 text-black/70">
            We use Ellison Replacement Windows for every window installation.
            Ellison has built a reputation for quality vinyl replacement
            windows that stand up to the elements while keeping your home
            comfortable and energy efficient.
          </p>
          <p className="mt-4 text-black/70">
            Every installation is backed by Ellison&apos;s Limited Lifetime
            Window and Door Warranty, so you can feel confident in your
            investment for years to come.
          </p>
        </Reveal>
        <StaggerGroup className="grid grid-cols-2 gap-4">
          <StaggerItem className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
            <Image
              src="/images/windows-installed.jpg"
              alt="Replacement windows installed on a home exterior"
              fill
              sizes="(min-width: 768px) 250px, 45vw"
              className="object-cover"
            />
          </StaggerItem>
          <StaggerItem className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
            <Image
              src="/images/ellison-window.jpg"
              alt="Ellison replacement window close-up"
              fill
              sizes="(min-width: 768px) 250px, 45vw"
              className="object-cover"
            />
          </StaggerItem>
        </StaggerGroup>
      </section>

      <section className="bg-brand-blue-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <Reveal>
            <h2 className="text-center text-2xl font-extrabold text-brand-navy-900">
              Why Homeowners Choose Ellison
            </h2>
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-3">
            {features.map((f) => (
              <StaggerItem key={f.title} className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-bold text-brand-navy-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-black/60">{f.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-10 rounded-xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-brand-navy-900">
              Warranty Coverage
            </h3>
            <p className="mt-2 text-sm text-black/70">
              Ellison windows and doors are covered by a Limited Lifetime
              Window and Door Warranty, protecting your investment against
              manufacturer defects for as long as you own your home.
            </p>
            <p className="mt-4 text-sm text-black/50">
              Full warranty terms and the complete Ellison product line are
              available at the{" "}
              <a
                href="https://www.ellisonwindows.com/replacement-windows/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-blue-600 underline"
              >
                Ellison Windows website
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <Faq items={faqItems} />

      <Reveal className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <section>
          <h2 className="text-2xl font-extrabold text-brand-navy-900">
            Ready to upgrade your windows?
          </h2>
          <p className="mt-2 text-black/60">
            Call {business.phone} or request a free estimate today.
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
