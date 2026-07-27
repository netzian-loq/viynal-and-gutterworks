"use client";

import { useState } from "react";
import Image from "next/image";
import { sidingColors, gutterColors } from "@/lib/colors";
import type { Project } from "@/lib/projects";

type Swatch = { name: string; hex: string };
type Category = "siding" | "gutters";

const palettes: Record<Category, Swatch[]> = {
  siding: sidingColors,
  gutters: gutterColors,
};

const categoryLabels: Record<Category, string> = {
  siding: "Siding Colors",
  gutters: "Gutter Colors",
};

function polygonToClipPath(points: [number, number][]) {
  return `polygon(${points.map(([x, y]) => `${x}% ${y}%`).join(", ")})`;
}

/** Turns a traced roofline into a thin closed ribbon straddling that line. */
function rooflineToRibbon(line: [number, number][], band = 2.5): [number, number][] {
  const upper = line.map(([x, y]) => [x, Math.max(0, y - band * 0.4)] as [number, number]);
  const lower = line.map(([x, y]) => [x, y + band * 0.6] as [number, number]);
  return [...upper, ...lower.reverse()];
}

export default function DesignCanvas({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(0);
  const [category, setCategory] = useState<Category>("siding");
  const [swatch, setSwatch] = useState<Swatch | null>(null);

  const active = projects[selected];
  const palette = palettes[category];

  function selectProject(i: number) {
    setSelected(i);
    setSwatch(null);
  }

  function selectCategory(c: Category) {
    setCategory(c);
    setSwatch(null);
  }

  return (
    <div>
      <div>
        <p className="text-sm font-semibold text-brand-navy-900">
          1. Choose a starting photo
        </p>
        <p className="mt-1 text-sm text-black/60">
          These are real completed projects &mdash; the only presets
          available here.
        </p>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {projects.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => selectProject(i)}
              aria-pressed={i === selected}
              aria-label={p.caption}
              className={`relative h-16 w-16 flex-none overflow-hidden rounded-lg ring-2 transition ${
                i === selected
                  ? "ring-brand-blue-600"
                  : "ring-transparent hover:ring-brand-blue-600/40"
              }`}
            >
              <Image
                src={p.src}
                alt={p.caption}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <div
        className="relative w-full overflow-hidden rounded-xl shadow-lg"
        style={{ aspectRatio: `${active.width} / ${active.height}` }}
      >
        <Image
          key={active.src}
          src={active.src}
          alt={active.alt}
          fill
          sizes="(min-width: 768px) 700px, 100vw"
          className="object-cover"
        />
        {category === "siding" &&
          swatch &&
          active.sidingMask.map((points, i) => (
            <div
              key={i}
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundColor: swatch.hex,
                mixBlendMode: "color",
                opacity: 0.6,
                clipPath: polygonToClipPath(points),
              }}
            />
          ))}
        {category === "gutters" && swatch && (
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              backgroundColor: swatch.hex,
              mixBlendMode: "color",
              opacity: 0.85,
              clipPath: polygonToClipPath(rooflineToRibbon(active.roofline)),
            }}
          />
        )}
      </div>

      <p className="mt-3 text-sm text-black/60">
        {swatch ? (
          category === "siding" ? (
            <>
              <span className="font-semibold text-brand-navy-900">
                Color preview: {swatch.name}.
              </span>{" "}
              Hand-traced to the siding area on this photo &mdash; not real
              product detection, so window and door trim may still pick up
              some tint.
            </>
          ) : (
            <>
              <span className="font-semibold text-brand-navy-900">
                Color preview: {swatch.name}.
              </span>{" "}
              Applied as a band along the traced roofline, where the gutter
              actually mounts &mdash; not a pixel-precise trace of the
              gutter itself.
            </>
          )
        ) : (
          <span className="font-semibold text-brand-navy-900">
            {active.caption}
          </span>
        )}
      </p>

      <div className="mt-8">
        <p className="text-sm font-semibold text-brand-navy-900">
          2. Try a color
        </p>
        <div className="mt-3 flex gap-2">
          {(Object.keys(palettes) as Category[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => selectCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                category === c
                  ? "bg-brand-navy-950 text-white"
                  : "bg-brand-blue-50 text-brand-navy-900 hover:bg-brand-blue-100"
              }`}
            >
              {categoryLabels[c]}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
          <button
            type="button"
            onClick={() => setSwatch(null)}
            aria-pressed={swatch === null}
            aria-label="Original photo, no color tint"
            className={`flex flex-col items-center gap-1.5 rounded-lg p-1.5 ${
              swatch === null ? "bg-brand-blue-50 ring-2 ring-brand-blue-600" : ""
            }`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-black/40">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4l16 16M20 4L4 20" strokeLinecap="round" />
              </svg>
            </span>
            <span className="text-center text-[11px] font-medium text-black/60">
              Original
            </span>
          </button>
          {palette.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setSwatch(c)}
              aria-pressed={swatch?.name === c.name}
              aria-label={c.name}
              className={`flex flex-col items-center gap-1.5 rounded-lg p-1.5 ${
                swatch?.name === c.name
                  ? "bg-brand-blue-50 ring-2 ring-brand-blue-600"
                  : ""
              }`}
            >
              <span
                className="h-10 w-10 rounded-full border border-black/10 shadow-sm"
                style={{ backgroundColor: c.hex }}
              />
              <span className="text-center text-[11px] font-medium text-black/60">
                {c.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
