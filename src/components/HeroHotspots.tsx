"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type Hotspot = {
  label: string;
  brand: string;
  href: string;
  top: string;
  left: string;
  flip?: boolean;
};

const hotspots: Hotspot[] = [
  {
    label: "Windows",
    brand: "Ellison",
    href: "/replacement-windows",
    top: "38%",
    left: "66%",
    flip: true,
  },
  {
    label: "Siding",
    brand: "Royal Building Products",
    href: "/vinyl-siding",
    top: "56%",
    left: "16%",
  },
  {
    label: "Gutters",
    brand: "Senox",
    href: "/gutters",
    top: "58%",
    left: "50%",
  },
];

const iconPaths: Record<string, string> = {
  Windows: "M4 4h16v16H4z M12 4v16 M4 12h16",
  Siding: "M4 20V10l8-6 8 6v10 M4 14h16",
  Gutters: "M4 10h16 M6 10v8a2 2 0 0 0 2 2h1 M17 10v8a2 2 0 0 1-2 2h-1",
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const pinVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "backOut" } },
};

export default function HeroHotspots() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      initial={shouldReduceMotion ? "visible" : "hidden"}
      animate="visible"
      variants={containerVariants}
    >
      {hotspots.map((h) => (
        <motion.div
          key={h.label}
          variants={pinVariants}
          className="pointer-events-auto absolute"
          style={{ top: h.top, left: h.left }}
        >
          <Link
            href={h.href}
            className={`group -m-2 flex max-w-[85vw] items-center gap-2 p-2 ${
              h.flip ? "flex-row-reverse" : ""
            }`}
          >
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white text-brand-navy-950 shadow-lg ring-4 ring-white/30 transition-transform group-hover:scale-110 group-active:scale-95">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d={iconPaths[h.label]} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="whitespace-nowrap rounded-full bg-black/55 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-brand-blue-600">
              {h.label}
              <span className="ml-1 hidden font-normal text-white/70 sm:inline">
                &middot; {h.brand}
              </span>
            </span>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
