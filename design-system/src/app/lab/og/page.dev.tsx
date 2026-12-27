import { DocsHeader, DocsPage } from "@/components/catalog/docs-prose";
import { groupOf, PAGES } from "@/components/catalog/registry";

const GROUPS = Map.groupBy(PAGES, groupOf);

/** Every share image as the site serves it. A .dev.tsx page is not in the build: next.config.ts. */
export default function OgLabPage() {
  return (
    <DocsPage>
      <DocsHeader title="OG images" lead="The image each page shows when its link is shared." />
      <Group name="Overview" pages={[{ href: "/", image: "/opengraph-image.png" }]} />
      {[...GROUPS].map(([name, pages]) => (
        <Group key={name} name={name} pages={pages.map(({ slug }) => ({ href: `/${slug}`, image: `/${slug}/opengraph-image` }))} />
      ))}
    </DocsPage>
  );
}

function Group({ name, pages }: { name: string; pages: { href: string; image: string }[] }) {
  return (
    <section>
      <h2 id={name.toLowerCase().replace(" ", "-")} data-toc="" className="text-lg font-semibold">
        {name} <span className="font-normal text-muted-foreground tabular-nums">{pages.length}</span>
      </h2>
      <ul className="mt-4 grid gap-x-6 gap-y-8 sm:grid-cols-2">
        {pages.map(({ href, image }) => (
          <li key={href}>
            <a href={href} className="font-mono text-sm hover:underline">
              <img src={image} alt="" loading="lazy" width={1200} height={630} className="mb-2 rounded-md border border-border" />
              {href}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
