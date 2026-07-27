import Link from "next/link";
import { business, nav } from "@/lib/business";

export default function Footer() {
  return (
    <footer className="bg-brand-navy-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <h2 className="text-lg font-bold">{business.name}</h2>
          <p className="mt-2 max-w-xs text-sm text-white/70">
            {business.tagline}. Family-owned and operated, serving{" "}
            {business.serviceArea}.
          </p>
          <div className="-ml-2 mt-4 flex flex-wrap">
            <a
              href={business.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded px-2 py-2 text-sm font-semibold text-brand-blue-500 hover:text-white"
            >
              Reviews on Facebook
            </a>
            <a
              href={business.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded px-2 py-2 text-sm font-semibold text-brand-blue-500 hover:text-white"
            >
              Reviews on Google
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/80">
            Site
          </h3>
          <ul className="mt-1">
            {nav.map((item) => (
              <li key={item.href}>
                {"external" in item && item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 text-sm text-white/70 hover:text-white"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-2 text-sm text-white/70 hover:text-white"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white/80">
            Contact
          </h3>
          <ul className="mt-1 text-sm text-white/70">
            <li>
              <a href={business.phoneHref} className="block py-2 hover:text-white">
                {business.phone}
              </a>
            </li>
            <li>
              <a href={business.emailHref} className="block py-2 hover:text-white">
                {business.email}
              </a>
            </li>
            <li className="py-2">
              {business.streetAddress}, {business.city}, {business.state}{" "}
              {business.zip}
            </li>
            <li className="py-2">{business.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        &copy; {new Date().getFullYear()} {business.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
