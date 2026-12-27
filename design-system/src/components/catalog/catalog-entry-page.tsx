import { ChevronLeft, ChevronRight } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@tallwatch/ui/primitives/item";
import Link from "next/link";
import { DocsHeader, DocsPage } from "./docs-prose";
import { MdxPage } from "./mdx-page";
import { pageAsText } from "./page-text";
import { findPage, neighbours, type Page } from "./registry";

export async function CatalogEntryPage({ slug }: { slug: string }) {
  const page = findPage(slug);
  if (!page) return null;
  const { prev, next } = neighbours(slug);
  const lead = page.lead ?? page.purpose;
  const text = `# ${page.name}\n\n${lead}\n\n${await pageAsText(slug, { withCode: true })}`;

  return (
    <DocsPage>
      <DocsHeader
        title={page.name}
        lead={lead}
        action={
          <CopyButton value={text} variant="outline" size="xs">
            Copy page
          </CopyButton>
        }
      />
      <MdxPage slug={slug} />
      <footer className="border-t border-border pt-8">
        <nav aria-label="Pagination" className="grid grid-cols-2 gap-3">
          {prev ? <Neighbour page={prev} direction="prev" /> : <span />}
          {next ? <Neighbour page={next} direction="next" /> : null}
        </nav>
      </footer>
    </DocsPage>
  );
}

function Neighbour({ page, direction }: { page: Page; direction: "prev" | "next" }) {
  const isNext = direction === "next";
  return (
    <div className={isNext ? "col-start-2" : undefined}>
      <Item variant="outline" render={<Link href={`/${page.slug}`} />}>
        {isNext ? null : (
          <ItemMedia>
            <Icon icon={ChevronLeft} size="sm" tone="muted" />
          </ItemMedia>
        )}
        <ItemContent>
          <ItemDescription>{isNext ? "Next" : "Previous"}</ItemDescription>
          <ItemTitle>{page.name}</ItemTitle>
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
