import { pageAsText } from "@/components/catalog/page-text";
import { CATALOG, COMPONENTS, FOUNDATION_PAGES } from "@/components/catalog/registry";
import { HOOK_PAGES } from "@/components/catalog/registry-hooks";
import { SITE_URL } from "@/components/seo/page-metadata";

export const dynamic = "force-static";

// The whole catalog as plain text, for coding agents: the same data as the pages.
export async function GET() {
  const lines = [
    "# Tallwatch UI",
    "",
    "The design system behind Tallwatch: React components on shadcn/ui and Base UI, with Tailwind CSS 4 tokens.",
    `Install any component in a shadcn project: npx shadcn@latest add ${SITE_URL}/r/<name>.json`,
    "Never put className on a design-system component; use its props, or a plain wrapper element for layout.",
    "",
    "## Foundations",
    "",
    ...FOUNDATION_PAGES.flatMap((entry) => [`- ${entry.name} (${SITE_URL}/${entry.slug}): ${entry.purpose}`]),
    "",
    "## Components and hooks",
    "",
  ];
  for (const { slug, name, purpose } of [...COMPONENTS, ...HOOK_PAGES]) {
    const page = (await pageAsText(slug, { withCode: false }))
      .replace(/^(#+) /gm, "##$1 ")
      .replaceAll("](/", `](${SITE_URL}/`);
    lines.push(`### ${name}`, "", `${SITE_URL}/${slug}`, "", purpose, "", page);
  }
  lines.push(`Pages: ${CATALOG.length}.`);
  return new Response(`${lines.join("\n")}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
