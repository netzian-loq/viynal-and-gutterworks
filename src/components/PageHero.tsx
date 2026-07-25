import Reveal from "@/components/motion/Reveal";
import ParallaxHeroBackground from "@/components/motion/ParallaxHeroBackground";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbPath,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbPath?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy-950 via-brand-navy-900 to-brand-navy-800 text-white">
      <ParallaxHeroBackground />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        {breadcrumbPath && (
          <div className="mb-4">
            <Breadcrumbs label={title} path={breadcrumbPath} />
          </div>
        )}
        <Reveal>
          {eyebrow && (
            <p className="text-sm font-bold uppercase tracking-widest text-brand-blue-500">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
