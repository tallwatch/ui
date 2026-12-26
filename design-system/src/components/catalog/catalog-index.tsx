import Link from "next/link";
import { Item, ItemContent, ItemTitle } from "@tallwatch/ui/primitives/item";
import { DocsHeader, DocsPage, DocsSection, RuleList } from "./docs-prose";
import { installCommand, REGISTRY_LINE } from "./install";
import { InstallCommand } from "./install-command";
import { type CatalogEntry, COMPONENTS, FOUNDATION_PAGES } from "./registry";

const PRINCIPLES = [
  {
    lead: "Collections are tables.",
    body: "Monitors, incidents, alerts and channels get a table with a toolbar for search and filters, not a grid of cards.",
  },
  {
    lead: "Detail pages follow one shape.",
    body: "A title, tabs for the sections, then tiles.",
  },
  {
    lead: "Copy is plain and short.",
    body: "Sentence case, never uppercase, no emojis or symbol shorthand. Say what happened and what to do next.",
  },
  {
    lead: "Color comes from roles.",
    body: "Every color is a token named for its job, so the light and dark themes both work with no extra code.",
  },
  {
    lead: "Status is never color alone.",
    body: "Every state pairs a color with a shape and a label, so it reads in grayscale and to a screen reader.",
  },
  {
    lead: "Motion explains a change.",
    body: "Animate only what changed state, keep it under 250ms (sheets take 300ms), and honor reduced motion.",
  },
] as const;

export function CatalogIndex() {
  return (
    <DocsPage>
      <DocsHeader
        title="Tallwatch UI"
        lead="The design system behind Tallwatch, an uptime monitoring app. Every example on this site is the real React component the app ships, built on shadcn/ui and Base UI."
      />
      <DocsSection
        title="Start here"
        description="What every component is built on: color tokens, and Tailwind's type, shadows and motion."
      >
        <EntryGrid entries={FOUNDATION_PAGES} />
      </DocsSection>
      <DocsSection
        title="Components"
        description="Every component, A to Z, with live examples and the rules for using it."
      >
        <EntryGrid entries={COMPONENTS} />
      </DocsSection>
      <DocsSection
        title="Install"
        description="Any project set up with shadcn and Tailwind CSS 4 can pull one component, with the tokens, icons and hooks it needs. Give the registry its short name once, in components.json, then add components by name."
      >
        <div className="flex flex-col gap-3">
          <InstallCommand command={REGISTRY_LINE} />
          <InstallCommand command={installCommand("button")} />
        </div>
      </DocsSection>
      <DocsSection
        title="Principles"
        description="The short version of how the app is put together."
      >
        <RuleList rules={PRINCIPLES} />
      </DocsSection>
    </DocsPage>
  );
}

function EntryGrid({ entries }: { entries: readonly CatalogEntry[] }) {
  return (
    <ul className="-mx-3 grid grid-cols-2 gap-1 sm:grid-cols-3">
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
