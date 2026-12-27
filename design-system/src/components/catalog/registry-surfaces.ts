import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const SURFACES: CatalogEntry[] = [
  primitive("item", {
    name: "Item",
    purpose: "A row with media, a title, a description and actions on the right, for short lists and pickers. The whole row can be a link.",
  }),
  primitive("empty", {
    name: "Empty",
    purpose: "Fills a section that has nothing to show, says why, and offers the next step, such as adding the first item or clearing filters.",
  }),
  primitive("accordion", {
    name: "Accordion",
    purpose: "Stacked sections that expand on demand, for secondary detail such as advanced settings. One opens at a time unless you allow several.",
  }),
  primitive("avatar", {
    name: "Avatar",
    purpose: "A person's photo or a face drawn from their name, a workspace's logo or color field, or a site's favicon, alone or in an overlapping group.",
  }),
  primitive("separator", {
    name: "Separator",
    purpose: "A 1px hairline that divides groups of content, horizontally or vertically.",
  }),
  primitive("code-block", {
    name: "Code block",
    purpose: "Syntax-highlighted code with a copy button and line numbers, for API payloads, headers, webhook templates and shell commands.",
  }),
  primitive("tabs", {
    name: "Tabs",
    purpose: "Tabs that switch between views of one object. An underline marks the open one.",
  }),
  primitive("breadcrumb", {
    name: "Breadcrumb",
    purpose: "Shows where a page sits and links back up the hierarchy. The page name truncates so the trail stays on one line.",
  }),
  primitive("cursor-pagination", {
    name: "Cursor pagination",
    purpose: "Previous and next buttons for lists paged by cursor, with a label that shows the range on screen and the total when it is known.",
  }),
  primitive("panel", {
    name: "Panel",
    purpose: "The default page section: a titled tray with actions in its header around one raised surface for a table, chart or form.",
  }),
];
