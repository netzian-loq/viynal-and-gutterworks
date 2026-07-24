import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ColorSwatchGrid from "@/components/ColorSwatchGrid";
import Reveal from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Seamless Gutter Installation",
  description:
    "Senox seamless aluminum gutters installed in Shelbyville, TN. 5″ & 6″ K-style and 6″ Half Round in 30+ colors and copper.",
  alternates: { canonical: "/gutters" },
};

const gutterColors = [
  { name: "White", hex: "#F2F2F0" },
  { name: "Almond", hex: "#E6D9BF" },
  { name: "Clay", hex: "#B98A5C" },
  { name: "Sandstone", hex: "#C9B48C" },
  { name: "Musket Brown", hex: "#5B4636" },
  { name: "Royal Brown", hex: "#4A3628" },
  { name: "Mill Bronze", hex: "#6B5B4B" },
  { name: "Copper Penny", hex: "#B26A3E" },
  { name: "Forest Green", hex: "#3E5641" },
  { name: "Slate Gray", hex: "#5B5F62" },
  { name: "Ivy", hex: "#4C5B45" },
  { name: "Black", hex: "#1C1C1C" },
];

export default function GuttersPage() {
  return (
    <div>
      <PageHero
        eyebrow="Seamless Gutters"
        title="Senox Seamless Aluminum Gutters"
        description="American-made gutters, custom-formed on-site for a perfect, seamless fit on your home."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center">
        <Reveal direction="left">
          <h2 className="text-2xl font-extrabold text-brand-navy-900">
            American-Made Quality Since 1972
          </h2>
          <p className="mt-4 text-black/70">
            We use Senox guttering material for our gutter jobs. Senox has
            been in business since 1972 and manufactures all-American-made
            products &mdash; the quality you want whether you&apos;re
            building a new home or updating your existing gutters for
            decades of protection.
          </p>
          <p className="mt-4 text-black/70">
            Senox manufactures the largest selection of seamless raingutter
            products, with a complete line of 5&Prime; &amp; 6&Prime; regular
            K-style and 6&Prime; Half Round gutters, available in 30 painted
            aluminum colors and copper.
          </p>
        </Reveal>
        <StaggerGroup className="grid grid-cols-2 gap-4">
          <StaggerItem className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
            <Image
              src="/images/gutter-kstyle.jpg"
              alt="K-style seamless gutter installed on a home"
              fill
              sizes="(min-width: 768px) 250px, 45vw"
              className="object-cover"
            />
          </StaggerItem>
          <StaggerItem className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-lg">
            <Image
              src="/images/gutter-halfround.jpg"
              alt="Half Round gutter installed on a home"
              fill
              sizes="(min-width: 768px) 250px, 45vw"
              className="object-cover"
            />
          </StaggerItem>
        </StaggerGroup>
      </section>

      <section className="bg-brand-blue-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <StaggerGroup className="grid gap-8 md:grid-cols-2">
            <StaggerItem className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-brand-navy-900">
                5&Prime; &amp; 6&Prime; K-Style
              </h3>
              <p className="mt-2 text-sm text-black/60">
                Our most popular style &mdash; higher capacity and a clean,
                modern profile that fits most homes.
              </p>
            </StaggerItem>
            <StaggerItem className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-brand-navy-900">
                6&Prime; Half Round
              </h3>
              <p className="mt-2 text-sm text-black/60">
                A classic, curved profile often paired with historic or
                high-end homes for a traditional look.
              </p>
            </StaggerItem>
          </StaggerGroup>

          <Reveal className="mt-10 rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-brand-navy-900">
              Explore Gutter Colors
            </h2>
            <p className="mt-2 max-w-2xl text-black/60">
              30+ painted aluminum colors, plus copper, are available. Swatches
              below are a close approximation &mdash; ask us for physical
              samples to match your home exactly.
            </p>
            <div className="mt-6">
              <ColorSwatchGrid title="" swatches={gutterColors} />
            </div>
            <p className="mt-6 text-sm text-black/50">
              Want the full manufacturer catalog? View the{" "}
              <a
                href="https://senox.com/colors/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-blue-600 underline"
              >
                Senox color catalog
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <Reveal className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <section>
          <h2 className="text-2xl font-extrabold text-brand-navy-900">
            Get a free gutter estimate
          </h2>
          <p className="mt-2 text-black/60">
            Call {business.phone} or send us a message to schedule a visit.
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
