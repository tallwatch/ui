import { notFound } from "next/navigation";
import { findPage, PAGES } from "@/components/catalog/registry";
import { OG_SIZE, ogCard } from "@/components/seo/og-card";
import { SITE_NAME } from "@/components/seo/page-metadata";

export const dynamic = "force-static";
export const alt = SITE_NAME;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PAGES.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = findPage(slug);
  if (!page) notFound();
  return ogCard(page);
}
