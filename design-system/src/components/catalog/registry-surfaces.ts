import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const SURFACES: CatalogEntry[] = [
  primitive("item", {
    name: "Item",
    purpose: "A row with media, a title, a description and actions on the right, for short lists and pickers. The whole row can be a link.",
    use: "A short list of things without columns, such as channels to pick from or the next page.",
    instead: [
      { when: "For rows with the same columns", slug: "data-table" },
      { when: "For one setting per row", slug: "settings-row" },
      { when: "For a titled section", slug: "panel" },
    ],
    practices: [
      "Give every row in a list the same parts, so the eye can run down them.",
      "Make the whole row the link or button when the row has one target.",
      "Use the muted style for the current row and the outline style for a row that stands alone.",
      "Put a short fact such as a time in the title's meta, and keep actions on the right so they line up from row to row.",
    ],
  }),
  primitive("empty", {
    name: "Empty",
    purpose: "Fills a section that has nothing to show, says why, and offers the next step, such as adding the first item or clearing filters.",
    use: "A section with nothing in it yet, nothing that matches, or nothing because loading failed.",
    instead: [
      { when: "While it is still loading", slug: "skeleton" },
      { when: "When there is content and a problem beside it", slug: "alert" },
    ],
    practices: [
      "Say one thing in one short line. Nothing yet and nothing matches the filter are different messages.",
      "Offer the next step when there is one, such as adding the first monitor or clearing filters.",
      "Open a page's first-run state with an icon wall that answers one question, such as what can I watch. Everywhere else, show one icon for what is missing.",
      "For a failed load, write Couldn't load and the noun, then Check your connection and try again, with a Retry action button.",
      "Keep loaded data on screen when a refresh fails. Show the failed state only when there is nothing else to show.",
    ],
  }),
  primitive("accordion", {
    name: "Accordion",
    purpose: "Stacked sections that expand on demand, for secondary detail such as advanced settings. One opens at a time unless you allow several.",
    use: "Secondary detail that most people skip, such as advanced settings or questions and answers.",
    instead: [
      { when: "For views people switch between", slug: "tabs" },
      { when: "For the detail of one row in a list", slug: "sheet" },
    ],
    practices: [
      "Keep anything people need to finish the task out of it.",
      "Allow several open rows when people compare them side by side.",
      "Write each trigger as a clear name for what is inside, not More or Details.",
      "Keep a row with nothing to expand visible but disabled, so the list still reads in order.",
    ],
  }),
  primitive("avatar", {
    name: "Avatar",
    purpose: "A person's photo or a face drawn from their name, a workspace's logo or color field, or a site's favicon, alone or in an overlapping group.",
    use: "A person, a workspace or a site, next to its name.",
    instead: [
      { when: "For a person or workspace people pick from a list", slug: "item" },
      { when: "For a state", slug: "badge" },
    ],
    practices: [
      "Pass the name as the fallback, so a missing photo draws the same picture every time. For a workspace or status page, use the org kind.",
      "Use the small size in tables, menus and lists, and the default size in settings rows and headers.",
      "In a group, show a few avatars and a count of the rest.",
      "Keep people, workspaces, logos and favicons square. Never round one.",
    ],
  }),
  primitive("separator", {
    name: "Separator",
    purpose: "A 1px hairline that divides groups of content, horizontally or vertically.",
    use: "A line between groups when space alone does not show where one ends.",
    instead: [
      { when: "For a titled section", slug: "panel" },
      { when: "For rows of settings, which draw their own lines", slug: "settings-row" },
    ],
    practices: [
      "Draw each border once. Skip a separator next to an edge that already has a border.",
      "Give a vertical separator a row with a set height to stretch to.",
      "Prefer space to separate groups, and add a hairline only when space alone is not clear.",
    ],
  }),
  primitive("code-block", {
    name: "Code block",
    purpose: "Syntax-highlighted code with a copy button and line numbers, for API payloads, headers, webhook templates and shell commands.",
    use: "Code people read or copy: payloads, headers, webhook templates and commands.",
    instead: [
      { when: "For log lines", slug: "log-view" },
      { when: "For one short value", slug: "copy-button" },
      { when: "For code people edit", slug: "textarea" },
    ],
    practices: [
      "Wrap a short value people must read whole, such as a URL, and let code scroll sideways.",
      "Cap the height of long code so it scrolls inside the block.",
      "Set the language for highlighting. Unknown languages show as plain text.",
    ],
  }),
  primitive("tabs", {
    name: "Tabs",
    purpose: "Tabs that switch between views of one object. The active one has a pill and an underline on the full-width rule.",
    use: "Views of one object that people move between, such as a monitor's overview, logs and settings.",
    instead: [
      { when: "For a filter or a form choice", slug: "toggle-group" },
      { when: "For detail people open and close on one page", slug: "accordion" },
      { when: "For moving between pages up the tree", slug: "breadcrumb" },
    ],
    practices: [
      "Name each tab with a noun or two, in the order people need them.",
      "Keep a page's active tab in the URL so people can link to it. Tabs in a dialog or an editor do not need this.",
      "Let the tab row scroll on narrow screens instead of wrapping, and give every tab an icon or none of them.",
      "Keep the same tabs, disabled, while the page loads so the row does not shift.",
    ],
  }),
  primitive("breadcrumb", {
    name: "Breadcrumb",
    purpose: "Shows where a page sits and links back up the hierarchy. Long names truncate so the trail stays on one line.",
    use: "A page that sits under another one, such as one monitor under Monitors.",
    instead: [
      { when: "For views of the same object", slug: "tabs" },
      { when: "For paging through a list", slug: "cursor-pagination" },
    ],
    practices: [
      "Make the current page the last crumb, as text rather than a link.",
      "Use client-side links so moving up the trail does not reload the page.",
      "Cap the width of long names so the trail stays on one line.",
      "Skip it on top-level pages, where the navigation already says where you are.",
    ],
  }),
  primitive("cursor-pagination", {
    name: "Cursor pagination",
    purpose: "Previous and next buttons for lists paged by cursor, with a label that shows the range on screen and the total when it is known.",
    use: "A list that the API returns one page at a time.",
    instead: [
      { when: "For lines that keep arriving", slug: "log-view" },
      { when: "For the previous and next of one item", slug: "button-group" },
    ],
    practices: [
      "Disable both buttons while the next page loads, and keep them focusable.",
      "Show the total when the API knows it, and name the items with the word people see, such as alerts.",
      "Hide it when there is one page with no rows, and let the empty state speak.",
    ],
  }),
  primitive("panel", {
    name: "Panel",
    purpose: "The default page section: a titled tray with actions in its header around one raised surface for a table, chart or form.",
    use: "A section of a page: a table, a chart, a form or a group of settings under one title.",
    instead: [
      { when: "For one thing in a short list", slug: "item" },
      { when: "For a message", slug: "alert" },
      { when: "For a task over the page", slug: "dialog" },
    ],
    practices: [
      "Give it a title with no description, and put its actions in the header.",
      "Leave the header out for a box with nothing to title, such as a checkout summary or a quote. There is no separate card.",
      "Remove the body padding for tables and lists so they run edge to edge.",
      "End a form panel with a footer that holds the submit button.",
      "Give header buttons and selects the secondary style, and let several fill the width on phones.",
    ],
  }),
];
