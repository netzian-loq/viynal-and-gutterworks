import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ColorSwatchGrid from "@/components/ColorSwatchGrid";
import Reveal from "@/components/motion/Reveal";
import Faq from "@/components/Faq";
import { business } from "@/lib/business";

const faqItems = [
  {
    question: "How long does vinyl siding installation take?",
    answer:
      "Most single-family homes are fully sided in 3–5 days, depending on square footage, the number of stories, and how much trim work is involved. We'll give you a firm timeline as part of your free estimate.",
  },
  {
    question: "Do I need to remove my old siding first?",
    answer:
      "In most cases, yes — removing the old siding lets us inspect and repair the sheathing underneath, which gives you a straighter, longer-lasting result than installing over existing siding.",
  },
  {
    question: "What does the Royal Building Products warranty actually cover?",
    answer:
      "Royal's Double Lifetime Warranty covers manufacturing defects for as long as you own your home, and continues at full (non-prorated) coverage for the next owner if you sell — unlike many competitors that reduce coverage after a resale.",
  },
  {
    question: "Can you match my existing siding color or style?",
    answer:
      "We'll bring physical Royal Building Products samples to your home so you can compare them against your existing trim, roof, and landscaping in real daylight before you commit to a color.",
  },
];

export const metadata: Metadata = {
  title: "Vinyl Siding Installation",
  description:
    "Royal Building Products vinyl siding installed in Shelbyville, TN. Double Lifetime Warranty. Browse siding, shake, and board & batten colors.",
  alternates: { canonical: "/vinyl-siding" },
};

const sidingColors = [
  { name: "Arctic White", hex: "#F5F6F5" },
  { name: "Colonial White", hex: "#EFE9DD" },
  { name: "Sandstone Beige", hex: "#D8C7A8" },
  { name: "Wicker", hex: "#C9B48C" },
  { name: "Clay", hex: "#B98A5C" },
  { name: "Cypress", hex: "#8C9077" },
  { name: "Woodland Green", hex: "#4C5B45" },
  { name: "Musket Brown", hex: "#5B4636" },
  { name: "Storm Cloud Gray", hex: "#8A8F94" },
  { name: "Slate Blue", hex: "#516176" },
  { name: "Autumn Red", hex: "#8C3B2E" },
  { name: "Black", hex: "#1C1C1C" },
];

const shakeColors = [
  { name: "Cedar", hex: "#B4855A" },
  { name: "Weathered Wood", hex: "#8C7A63" },
  { name: "Harvard Slate", hex: "#5B5F62" },
  { name: "Nantucket Gray", hex: "#A6A69B" },
];

const boardBattenColors = [
  { name: "Espresso", hex: "#3B2A20" },
  { name: "Coastal Blue", hex: "#3E5C76" },
  { name: "Fern", hex: "#4B5F44" },
  { name: "Charcoal", hex: "#3A3A3A" },
];

export default function VinylSidingPage() {
  return (
    <div>
      <PageHero
        eyebrow="Vinyl Siding"
        title="Royal Building Products Vinyl Siding"
        description="Durable, low-maintenance siding backed by a Double Lifetime Warranty, installed by your Shelbyville, TN home improvement pros."
        breadcrumbPath="/vinyl-siding"
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center">
        <Reveal direction="left">
          <h2 className="text-2xl font-extrabold text-brand-navy-900">
            Built to Last, Backed by a Real Warranty
          </h2>
          <p className="mt-4 text-black/70">
            We use Royal Building Products for our home improvement and new
            construction jobs. They provide a superior warranty for their
            products when you register your house with them.
          </p>
          <p className="mt-4 text-black/70">
            Royal&apos;s Double Lifetime Warranty provides full coverage to
            both the first and second owner, while other vinyl manufacturers
            often prorate their warranties for second owners. Our warranty is
            backed by real innovation and technology &mdash; giving you peace
            of mind and improved resale value for the first owner.
          </p>
        </Reveal>
        <Reveal direction="right" delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
          <Image
            src="/images/siding-house.jpg"
            alt="Home with newly installed vinyl siding"
            fill
            sizes="(min-width: 768px) 500px, 90vw"
            className="object-cover"
          />
        </Reveal>
      </section>

      <section className="bg-brand-blue-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-extrabold text-brand-navy-900">
              Explore Colors &amp; Styles
            </h2>
            <p className="mt-2 max-w-2xl text-black/60">
              Browse popular siding, shake, and board &amp; batten colors below.
              Swatches are a close approximation &mdash; we&apos;ll bring
              physical samples to your home so you can see the true color and
              texture in person.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-10 md:grid-cols-1">
            <Reveal className="rounded-xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="relative h-16 w-28 flex-none overflow-hidden rounded-md">
                  <Image src="/images/siding-house.jpg" alt="Standard lap siding sample" fill className="object-cover" />
                </div>
                <div>
                  <p className="font-bold text-brand-navy-900">Standard Lap Siding</p>
                  <p className="text-sm text-black/60">Our most popular profile</p>
                </div>
              </div>
              <ColorSwatchGrid title="" swatches={sidingColors} />
            </Reveal>

            <Reveal className="rounded-xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="relative h-16 w-28 flex-none overflow-hidden rounded-md">
                  <Image src="/images/siding-shake.png" alt="Shake siding sample" fill className="object-contain" />
                </div>
                <div>
                  <p className="font-bold text-brand-navy-900">Shake &amp; Shingle</p>
                  <p className="text-sm text-black/60">Classic textured accent siding</p>
                </div>
              </div>
              <ColorSwatchGrid title="" swatches={shakeColors} />
            </Reveal>

            <Reveal className="rounded-xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="relative h-16 w-28 flex-none overflow-hidden rounded-md">
                  <Image src="/images/siding-board-batten.png" alt="Board and batten siding sample" fill className="object-contain" />
                </div>
                <div>
                  <p className="font-bold text-brand-navy-900">Board &amp; Batten</p>
                  <p className="text-sm text-black/60">Modern vertical profile</p>
                </div>
              </div>
              <ColorSwatchGrid title="" swatches={boardBattenColors} />
            </Reveal>
          </div>

          <p className="mt-8 text-sm text-black/50">
            Want the full manufacturer catalog and specs? View the{" "}
            <a
              href="https://royalbuildingproducts.com/products/siding/estate"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-blue-600 underline"
            >
              Royal Building Products siding catalog
            </a>
            .
          </p>
        </div>
      </section>

      <Faq items={faqItems} />

      <Reveal className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <section>
          <h2 className="text-2xl font-extrabold text-brand-navy-900">
            Ready to see samples in person?
          </h2>
          <p className="mt-2 text-black/60">
            Call {business.phone} or request a free estimate and we&apos;ll
            bring color samples right to your door.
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
