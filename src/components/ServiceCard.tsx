import Link from "next/link";
import Image from "next/image";

export default function ServiceCard({
  href,
  title,
  description,
  image,
  imageAlt,
}: {
  href: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative h-48 w-full overflow-hidden bg-brand-blue-50">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-brand-navy-900">{title}</h3>
        <p className="mt-2 flex-1 text-sm text-black/70">{description}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-blue-600">
          Learn more
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
