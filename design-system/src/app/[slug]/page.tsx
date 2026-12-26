import { notFound } from "next/navigation";
import { CatalogEntryPage } from "@/components/catalog/catalog-entry-page";
import { CATALOG, findEntry } from "@/components/catalog/registry";
import { pageMetadata } from "@/components/seo/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATALOG.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = findEntry(slug);
  return entry ? pageMetadata({ title: entry.name, description: entry.purpose, path: `/${slug}` }) : {};
}

export default async function DesignSystemEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!findEntry(slug)) notFound();
  return <CatalogEntryPage slug={slug} />;
}
