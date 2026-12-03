import type { MetadataRoute } from "next";
import { publicPages, siteOrigin } from "@/app/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return publicPages.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
