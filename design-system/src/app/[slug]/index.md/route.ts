import { wholePageAsText } from "@/components/catalog/page-text";
import { PAGES } from "@/components/catalog/registry";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map(({ slug }) => ({ slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Plain text, because browsers download text/markdown. The Dockerfile's Caddyfile says the same for the export.
  return new Response(`${await wholePageAsText(slug)}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
