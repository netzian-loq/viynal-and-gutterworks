import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "See recent vinyl siding, gutter, and replacement window projects completed by Vinyl and Gutterworks of Shelbyville.",
  alternates: { canonical: "/our-work" },
};

const projects = [
  {
    src: "/images/our-work/project-stacey.jpg",
    alt: "Home with Ironstone vinyl siding and Colonial Gray shake accents",
    caption: "Ironstone Siding with Colonial Gray Shake",
  },
  {
    src: "/images/our-work/project-ben-adams.jpg",
    alt: "Farmhouse style home with new vinyl siding",
    caption: "Farmhouse Style",
  },
  {
    src: "/images/our-work/project-house1.jpg",
    alt: "Home with vinyl siding and Board and Batten accents",
    caption: "Vinyl Siding with Board & Batten",
  },
  {
    src: "/images/our-work/project-house3.jpg",
    alt: "Home with vinyl siding, shake, and Board and Batten",
    caption: "Siding, Shake & Board & Batten",
  },
  {
    src: "/images/our-work/project-house5.png",
    alt: "Home with vinyl siding, stone accents, shake, and Board and Batten",
    caption: "Siding, Stone, Shake & Board & Batten",
  },
  {
    src: "/images/our-work/project-house6.png",
    alt: "White home with new siding and black gutters",
    caption: "White Siding with Black Gutters",
  },
  {
    src: "/images/our-work/project-house8.png",
    alt: "Home with blue vinyl siding and Board and Batten accents",
    caption: "Blue Siding with Board & Batten",
  },
  {
    src: "/images/our-work/project-house9.png",
    alt: "Home with Redwood vinyl siding and shake accents",
    caption: "Redwood Siding with Shake",
  },
  {
    src: "/images/our-work/project-house10.png",
    alt: "Home with Ironstone siding and black gutters",
    caption: "Ironstone Siding with Black Gutters",
  },
];

export default function OurWorkPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our Work"
        title="Recent Projects"
        description="A look at siding, gutter, and window projects we've completed for homeowners in Shelbyville and the surrounding communities."
        breadcrumbPath="/our-work"
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {projects.map((p) => (
            <StaggerItem
              key={p.src + p.caption}
              className="group overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm"
            >
              <figure>
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 45vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs font-semibold text-brand-navy-900">
                  {p.caption}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-8 text-center text-sm text-black/50">
          Have a project you&apos;d like us to feature? Send us photos when
          we finish your job &mdash; call {business.phone}.
        </p>
      </section>

      <section className="bg-brand-blue-50">
        <Reveal className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h2 className="text-2xl font-extrabold text-brand-navy-900">
            Like what you see?
          </h2>
          <p className="mt-2 text-black/60">
            Let&apos;s talk about your project. Free estimates, no pressure.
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
              className="rounded-md border border-brand-navy-900/20 px-6 py-3 text-base font-bold text-brand-navy-900 hover:bg-white"
            >
              Request Free Estimate
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
