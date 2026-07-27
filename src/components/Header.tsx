"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { business, nav } from "@/lib/business";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/10 shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.jpg"
            alt={`${business.name} logo`}
            width={44}
            height={44}
            className="h-11 w-11 rounded-sm object-contain"
            priority
          />
          <span className="block max-w-[180px] text-base font-bold leading-tight text-brand-navy-900 sm:max-w-none sm:text-lg">
            {business.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            if ("external" in item && item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md px-3 py-2 text-sm font-semibold text-brand-navy-900 transition-colors hover:bg-brand-blue-50 hover:text-brand-blue-600"
                >
                  {item.label}
                </a>
              );
            }
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-brand-blue-50 text-brand-blue-600"
                    : "text-brand-navy-900 hover:bg-brand-blue-50 hover:text-brand-blue-600"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={business.phoneHref}
            className="rounded-md bg-brand-navy-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-blue-600"
          >
            Call {business.phone}
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-black/10 text-brand-navy-900 lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-black/10 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {nav.map((item) =>
              "external" in item && item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-base font-semibold text-brand-navy-900 hover:bg-brand-blue-50"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-base font-semibold text-brand-navy-900 hover:bg-brand-blue-50"
                >
                  {item.label}
                </Link>
              )
            )}
            <a
              href={business.phoneHref}
              className="mt-2 mb-3 rounded-md bg-brand-navy-900 px-4 py-3 text-center text-base font-bold text-white"
            >
              Call {business.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
