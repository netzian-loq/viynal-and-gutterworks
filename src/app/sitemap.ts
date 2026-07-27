import type { MetadataRoute } from "next";
import { business } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/vinyl-siding",
    "/gutters",
    "/replacement-windows",
    "/our-work",
    "/design-canvas",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${business.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
