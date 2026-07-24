import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import ParallaxImage from "@/components/motion/ParallaxImage";
import ParallaxHeroBackground from "@/components/motion/ParallaxHeroBackground";
import { business } from "@/lib/business";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy-950 via-brand-navy-900 to-brand-navy-800 text-white">
        <ParallaxHeroBackground />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2 md:items-center">
          <Reveal direction="up">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-blue-500">
              Shelbyville, TN &middot; Family-Owned Since {business.foundedYear}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Vinyl Siding, Gutters &amp; Windows Done Right
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/80">
              We help Shelbyville homeowners make their home improvement
              dreams a reality &mdash; quality workmanship, honest pricing,
              and a smooth, stress-free process from start to finish.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={business.phoneHref}
                className="rounded-md bg-brand-blue-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-brand-blue-600/30 transition-colors hover:bg-brand-blue-500"
              >
                Call {business.phone}
              </a>
              <Link
                href="/contact"
                className="rounded-md border border-white/30 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-white/10"
              >
                Get a Free Estimate
              </Link>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.15}>
            <ParallaxImage
              src="/images/home-hero-house.jpg"
              alt="Home with new vinyl siding installed by Vinyl & Gutterworks in Shelbyville, TN"
              priority
            />
          </Reveal>
        </div>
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
              description="Senox seamless aluminum gutters in 5″ and 6″ regular styles plus 6″ Half Round, in 30+ colors."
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
