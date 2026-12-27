import type { MetadataRoute } from "next";
import { PAGES } from "@/components/catalog/registry";
import { SITE_URL } from "@/components/seo/page-metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...PAGES.map(({ slug }) => ({ url: `${SITE_URL}/${slug}` }))];
}
