import Link from "next/link";
import { DocsSection, RuleList } from "./docs-prose";
import { type CatalogEntry, findEntry } from "./registry";

export function Guidance({ entry }: { entry: CatalogEntry }) {
  return (
    <DocsSection title="Best practices">
      {entry.use ? (
        <GuidancePart title="Use it for">
          <p className="text-sm text-pretty text-muted-foreground">{entry.use}</p>
        </GuidancePart>
      ) : null}
      {entry.instead ? (
        <GuidancePart title="Use something else">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {entry.instead.map(({ when, slug }) => (
              <li key={slug} className="text-pretty">
                {when}, use{" "}
                <Link
                  href={`/${slug}`}
                  className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-current"
                >
                  {findEntry(slug)?.name}
                </Link>
                .
              </li>
            ))}
          </ul>
        </GuidancePart>
      ) : null}
      {entry.use ? (
        <GuidancePart title="Rules">
          <RuleList rules={entry.practices.map((body) => ({ body }))} />
        </GuidancePart>
      ) : (
        <RuleList rules={entry.practices.map((body) => ({ body }))} />
      )}
    </DocsSection>
  );
}

function GuidancePart({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
      {children}
    </div>
  );
}
