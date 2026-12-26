import { ChevronLeft, ChevronRight } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@tallwatch/ui/primitives/item";
import Link from "next/link";
import { DocsHeader, DocsPage } from "./docs-prose";
import { Guidance } from "./guidance";
import { installCommand } from "./install";
import { InstallCommand } from "./install-command";
import { type CatalogEntry, findEntry, neighbours } from "./registry";
import { loadSpecimen } from "./specimens";

export async function CatalogEntryPage({ slug }: { slug: string }) {
  const entry = findEntry(slug);
  if (!entry) return null;
  const Specimen = await loadSpecimen(entry);
  const { prev, next } = neighbours(slug);

  return (
    <DocsPage>
      <DocsHeader title={entry.name} lead={entry.purpose} />
      {entry.sources[0]?.startsWith("packages/ui/src/primitives/") ? (
        <InstallCommand command={installCommand(entry.slug)} />
      ) : null}
      <div className="flex flex-col gap-12">
        <Specimen />
      </div>
      <Guidance entry={entry} />
      <footer className="border-t border-border pt-8">
        <nav aria-label="Pagination" className="grid grid-cols-2 gap-3">
          {prev ? <Neighbour entry={prev} direction="prev" /> : <span />}
          {next ? <Neighbour entry={next} direction="next" /> : null}
        </nav>
      </footer>
    </DocsPage>
  );
}

function Neighbour({ entry, direction }: { entry: CatalogEntry; direction: "prev" | "next" }) {
  const isNext = direction === "next";
  return (
    <div className={isNext ? "col-start-2" : undefined}>
      <Item variant="outline" render={<Link href={`/${entry.slug}`} />}>
        {isNext ? null : (
          <ItemMedia>
            <Icon icon={ChevronLeft} size="sm" tone="muted" />
          </ItemMedia>
        )}
        <ItemContent>
          <ItemDescription>{isNext ? "Next" : "Previous"}</ItemDescription>
          <ItemTitle>{entry.name}</ItemTitle>
        </ItemContent>
        {isNext ? (
          <ItemMedia>
            <Icon icon={ChevronRight} size="sm" tone="muted" />
          </ItemMedia>
        ) : null}
      </Item>
    </div>
  );
}
