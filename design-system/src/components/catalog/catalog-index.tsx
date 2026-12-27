import { Item, ItemContent, ItemTitle } from "@tallwatch/ui/primitives/item";
import Link from "next/link";
import { DocsHeader, DocsPage } from "./docs-prose";
import { type CatalogEntry, COMPONENTS, FOUNDATION_PAGES } from "./registry";
import { HOOK_PAGES } from "./registry-hooks";

export function CatalogIndex() {
  return (
    <DocsPage>
      <DocsHeader
        title="Tallwatch UI"
        lead="React components from Tallwatch, an uptime monitoring app. Built on shadcn/ui, Base UI and Tailwind CSS 4."
      />
      <div className="typeset typeset-docs">
        
        <h2 id="foundations" data-toc="">
          Foundations
        </h2>
        <EntryGrid entries={FOUNDATION_PAGES} />
        <h2 id="components" data-toc="">
          Components
        </h2>
        <EntryGrid entries={COMPONENTS} />
        <h2 id="hooks" data-toc="">
          Hooks
        </h2>
        <EntryGrid entries={HOOK_PAGES} />
        <h2 id="best-practices" data-toc="">
          Best practices
        </h2>
        <ul>
          <li>Show a collection as a table with a toolbar for search and filters.</li>
          <li>Give a detail page a title, then tabs, then panels.</li>
          <li>Write labels in sentence case. Say what happened and what to do next.</li>
        </ul>
      </div>
    </DocsPage>
  );
}

function EntryGrid({ entries }: { entries: readonly CatalogEntry[] }) {
  return (
    <ul className="not-typeset -mx-3 mt-4 grid text-foreground grid-cols-2 gap-1 sm:grid-cols-3">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Item size="sm" render={<Link href={`/${entry.slug}`} />}>
            <ItemContent>
              <ItemTitle>{entry.name}</ItemTitle>
            </ItemContent>
          </Item>
        </li>
      ))}
    </ul>
  );
}
