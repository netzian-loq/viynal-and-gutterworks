import Link from "next/link";
import { business } from "@/lib/business";

export default function Breadcrumbs({
  label,
  path,
}: {
  label: string;
  path: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: business.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: `${business.siteUrl}${path}`,
      },
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/60">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ol className="flex items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-white">
            Home
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li className="text-white/90" aria-current="page">
          {label}
        </li>
      </ol>
    </nav>
  );
}
