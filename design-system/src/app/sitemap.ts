import type { MetadataRoute } from "next";
import { CATALOG } from "@/components/catalog/registry";
import { SITE_URL } from "@/components/seo/page-metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...CATALOG.map((entry) => ({ url: `${SITE_URL}/${entry.slug}` }))];
}
