import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";

type Swatch = { name: string; hex: string; light?: boolean };

export default function ColorSwatchGrid({
  title,
  swatches,
}: {
  title: string;
  swatches: Swatch[];
}) {
  return (
    <div>
      {title && <h3 className="text-lg font-bold text-brand-navy-900">{title}</h3>}
      <StaggerGroup className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {swatches.map((s) => (
          <StaggerItem
            key={s.name}
            className="overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
          >
            <div
              className="h-16 w-full border-b border-black/10"
              style={{ backgroundColor: s.hex }}
              aria-hidden
            />
            <div className="px-3 py-2">
              <p className="text-sm font-semibold text-brand-navy-900">{s.name}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
