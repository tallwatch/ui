import { CATALOG, findEntry } from "@/components/catalog/registry";
import { OG_SIZE, ogCard } from "@/components/seo/og-card";
import { SITE_NAME } from "@/components/seo/page-metadata";

export const dynamic = "force-static";
export const alt = SITE_NAME;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return CATALOG.map((entry) => ({ slug: entry.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(slug);
  return ogCard({ title: entry?.name ?? SITE_NAME, description: entry?.purpose ?? "" });
}
