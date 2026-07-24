import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import HeroHotspots from "@/components/HeroHotspots";
import { business } from "@/lib/business";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
          <Reveal direction="up">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-blue-600">
              Shelbyville, TN &middot; Family-Owned Since {business.foundedYear}
            </p>
            <h1 className="mt-3 text-[11vw] font-extrabold uppercase leading-[0.9] tracking-tight text-brand-navy-950 sm:text-[8vw] lg:text-[5.5vw]">
              Vinyl and<br />Gutterworks<br />of Shelbyville
            </h1>
            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-lg text-lg text-black/60">
                Vinyl siding, seamless gutters &amp; replacement windows
                &mdash; installed by Shelbyville&apos;s trusted home
                improvement professionals since {business.foundedYear}.
              </p>
              <div className="flex flex-none flex-wrap gap-3">
                <a
                  href={business.phoneHref}
                  className="rounded-full bg-brand-navy-950 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-blue-600"
                >
                  Call {business.phone}
                </a>
                <Link
                  href="/contact"
                  className="rounded-full border border-brand-navy-950/20 px-6 py-3 text-sm font-bold uppercase tracking-wide text-brand-navy-950 transition-colors hover:bg-brand-blue-50"
                >
                  Free Estimate
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal direction="up" delay={0.15} className="mt-10 sm:mt-12">
          <div className="relative mx-auto aspect-[16/10] w-full max-w-6xl overflow-hidden sm:rounded-2xl sm:px-6 md:aspect-[16/8]">
            <div className="relative h-full w-full overflow-hidden sm:rounded-2xl">
              <Image
                src="/images/home-hero-house.jpg"
                alt="Home with new vinyl siding, gutters, and windows installed by Vinyl and Gutterworks of Shelbyville"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent px-6 pb-6 pt-16 sm:px-10 sm:pb-8">
                <p className="max-w-md text-sm font-medium text-white/90 sm:text-base">
                  Every project pairs trusted, warrantied materials with a
                  crew that treats your home like their own.
                </p>
              </div>
              <HeroHotspots />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal className="text-center">
          <h2 className="text-3xl font-extrabold text-brand-navy-900">
            Our Services
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-black/60">
            Three specialties, one trusted local crew. Explore each service
            to see materials, colors, and warranty details.
          </p>
        </Reveal>
        <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          <StaggerItem>
            <ServiceCard
              href="/vinyl-siding"
              title="Vinyl Siding"
              description="Royal Building Products siding with a Double Lifetime Warranty. Browse colors and styles right on our site."
              image="/images/siding-house.jpg"
              imageAlt="Vinyl siding installation example"
            />
          </StaggerItem>
          <StaggerItem>
            <ServiceCard
              href="/gutters"
              title="Seamless Gutters"
              description="Senox seamless aluminum gutters in 5″ and 6″ K-style, in 30+ colors."
              image="/images/gutter-kstyle.jpg"
              imageAlt="Seamless K-style gutter installation"
            />
          </StaggerItem>
          <StaggerItem>
            <ServiceCard
              href="/replacement-windows"
              title="Replacement Windows"
              description="Ellison replacement windows backed by a Limited Lifetime Window and Door Warranty."
              image="/images/windows-installed.jpg"
              imageAlt="Replacement windows installed on a home"
            />
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Why us */}
      <section className="bg-brand-blue-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center">
          <Reveal direction="up">
            <h2 className="text-3xl font-extrabold text-brand-navy-900">
              Your Hometown Home Improvement Professionals
            </h2>
            <p className="mt-4 text-black/70">
              At {business.name}, we&apos;re dedicated to helping you make
              your home improvement dreams a reality. We understand it can be
              a daunting task to take on a renovation project, which is why
              we strive to make the process as smooth and stress-free as
              possible.
            </p>
            <p className="mt-4 text-black/70">
              Our team of experienced professionals has been working with
              the {business.city} and surrounding communities since{" "}
              {business.foundedYear}, so you can rest assured we&apos;ll
              provide quality workmanship and customer service on every job.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                `Serving ${business.serviceArea} since ${business.foundedYear}`,
                "Trusted, warrantied materials from Royal, Senox & Ellison",
                "Straightforward estimates, no pressure tactics",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-brand-navy-900">
                  <svg
                    className="mt-0.5 h-5 w-5 flex-none text-brand-blue-600"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <StaggerGroup className="grid grid-cols-2 gap-4">
            <StaggerItem className="relative aspect-square overflow-hidden rounded-xl shadow-md">
              <Image
                src="/images/home-gutter.png"
                alt="Seamless gutter close-up"
                fill
                sizes="220px"
                className="object-cover"
              />
            </StaggerItem>
            <StaggerItem className="relative aspect-square overflow-hidden rounded-xl shadow-md">
              <Image
                src="/images/home-window.jpg"
                alt="Replacement window close-up"
                fill
                sizes="220px"
                className="object-cover"
              />
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-brand-navy-950 px-6 py-10 text-center text-white sm:flex-row sm:text-left">
          <div>
            <h2 className="text-2xl font-extrabold">
              Ready to update your home?
            </h2>
            <p className="mt-2 text-white/70">
              Call, email, or send us a message &mdash; we&apos;ll get back
              to you fast with a free estimate.
            </p>
          </div>
          <div className="flex flex-none flex-wrap justify-center gap-3">
            <a
              href={business.phoneHref}
              className="rounded-md bg-brand-blue-600 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-blue-500"
            >
              Call {business.phone}
            </a>
            <Link
              href="/contact"
              className="rounded-md border border-white/30 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
