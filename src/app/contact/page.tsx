import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/motion/Reveal";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Vinyl and Gutterworks of Shelbyville for a free estimate on vinyl siding, gutters, or replacement windows.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact Us"
        title="Get a Free Estimate"
        description="Tell us about your project and we'll get back to you fast. No pressure, just honest advice."
        breadcrumbPath="/contact"
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-5">
        <Reveal direction="left" className="md:col-span-3 rounded-xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
          <ContactForm />
        </Reveal>

        <Reveal direction="right" delay={0.1} className="md:col-span-2 space-y-6">
          <div className="rounded-xl bg-brand-navy-950 p-6 text-white shadow-sm">
            <h2 className="text-lg font-bold">Talk to us directly</h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <p className="text-white/60">Phone</p>
                <a href={business.phoneHref} className="text-lg font-bold text-brand-blue-500 hover:text-white">
                  {business.phone}
                </a>
              </li>
              <li>
                <p className="text-white/60">Email</p>
                <a href={business.emailHref} className="font-semibold text-brand-blue-500 hover:text-white">
                  {business.email}
                </a>
              </li>
              <li>
                <p className="text-white/60">Address</p>
                <p className="font-semibold">
                  {business.streetAddress}
                  <br />
                  {business.city}, {business.state} {business.zip}
                </p>
              </li>
              <li>
                <p className="text-white/60">Hours</p>
                <p className="font-semibold">{business.hours}</p>
              </li>
              <li>
                <p className="text-white/60">Service Area</p>
                <p className="font-semibold">{business.serviceArea}</p>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-black/10 bg-brand-blue-50 p-6">
            <h3 className="font-bold text-brand-navy-900">See our reviews</h3>
            <div className="mt-2 flex flex-col gap-2">
              <a
                href={business.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-600 hover:underline"
              >
                Reviews on Facebook
              </a>
              <a
                href={business.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-600 hover:underline"
              >
                Reviews on Google
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
