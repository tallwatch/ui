import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const DATA: CatalogEntry[] = [
  primitive("data-table", {
    name: "Data table",
    purpose: "A sortable, selectable table built on TanStack Table, with column options, loading rows and empty states in one frame.",
    extraSources: [
      "packages/ui/src/primitives/table.tsx",
      "packages/ui/src/primitives/table-tree.tsx",
      "packages/ui/src/primitives/data-table-view-options.tsx",
      "packages/ui/src/primitives/data-table-sort-header.tsx",
    ],
    use: "A collection people scan, sort or act on, such as monitors, incidents or members.",
    instead: [
      { when: "For a short list with no columns", slug: "item" },
      { when: "For events in time order", slug: "timeline" },
      { when: "For log lines", slug: "log-view" },
      { when: "For one setting per row", slug: "settings-row" },
    ],
    practices: [
      "Put a toolbar for search and filters above it.",
      "Make every row reachable by keyboard through a link or a button, even when the whole row is clickable.",
      "Turn off sorting on lists paged by cursor. Sorting one page suggests the whole list is sorted.",
      "Keep loading, error and empty states in the frame. Offer Retry after a failure and Clear filters when filters match nothing.",
      "Let the name column fill, right-align numbers, keep one badge per cell, and nest child rows with the tree cell.",
    ],
  }),
  primitive("chart", {
    name: "Chart",
    purpose: "Charts built on Recharts, with series colors from a config, flat bars, and a matching tooltip and legend.",
    use: "A measure over time or a comparison between parts, where the shape matters more than each number.",
    instead: [
      { when: "For one headline number", slug: "kpi-cards" },
      { when: "For the parts of one whole", slug: "stacked-bar" },
      { when: "For daily uptime", slug: "uptime-track" },
      { when: "For how much of a limit is used", slug: "usage-meter" },
    ],
    practices: [
      "Give the chart a fixed height so the layout does not jump when data arrives.",
      "Color series with the chart colors in order. Use a status color only when a series is a state, such as down checks.",
      "Show a legend for two or more series, and keep the axes and grid quiet.",
      "Never use two y-axes. Split measures with different scales into two charts.",
    ],
  }),
  primitive("chart-skeleton", {
    name: "Chart skeleton",
    purpose: "A loading placeholder shaped like the chart it stands in for, so nothing moves when the data arrives.",
    use: "The space a chart will fill, while its data loads.",
    instead: [
      { when: "For any other content that loads", slug: "skeleton" },
      { when: "When there is no data, or loading failed", slug: "empty" },
    ],
    practices: [
      "Match the chart's height first, then its shape if a variant exists, so nothing moves when the data loads.",
      "Do not add a loading label beside it. It already announces itself to screen readers.",
    ],
  }),
  primitive("log-view", {
    name: "Log view",
    purpose: "A log list: newest first, one dense monospaced line per entry, level stripes, live follow and new rows held behind a pill.",
    extraSources: ["packages/ui/src/primitives/log-view-parts.tsx"],
    use: "Lines that arrive over time and are read in order, such as server logs and check history.",
    instead: [
      { when: "For a collection such as monitors", slug: "data-table" },
      { when: "For the few events of one incident", slug: "timeline" },
      { when: "For one payload or command", slug: "code-block" },
    ],
    practices: [
      "Give every column but the message a width in characters, so the columns line up. Never cut a line short: a wide line scrolls sideways, as a table does.",
      "Show every time as a LogTime: its tooltip gives the epoch, UTC, local and relative time.",
      "Give every row one of three levels: info, warning or error. Only warning and error get a stripe; info stays plain.",
      "Hold new rows behind the pill unless the reader is following live at the top. In Live, a LogMarker shows where Live started.",
    ],
  }),
  primitive("settings-row", {
    name: "Settings row",
    purpose: "One setting per row: the label and description on the left, the control on the right, stacked on small screens.",
    use: "A setting people change on its own, on a settings page or in a panel.",
    instead: [
      { when: "For a form with one Save button", slug: "field" },
      { when: "For a list of things such as channels", slug: "item" },
    ],
    practices: [
      "Keep each row to one setting. Two controls are two rows.",
      "Describe what the setting changes in a line under the label.",
      "Link the control to its label and description so both are read aloud.",
      "When a setting is unavailable, say why in the description instead of only disabling it.",
    ],
  }),
  primitive("toolbar", {
    name: "Toolbar",
    purpose: "The row above a table: a search field, then filters, then actions on the right. On phones the search takes its own row and the rest wraps below it.",
    use: "Search, filters and actions for the table right below them.",
    instead: [
      { when: "For actions on one panel", slug: "panel" },
      { when: "For actions on the rows people picked", slug: "selection-bar" },
    ],
    practices: [
      "Order the row: search, filters, Clear when any filter is set, then actions pushed to the right.",
      "Use the small size of each control so the row stays compact.",
      "Name the toolbar when it holds filters, so screen readers announce it as a group.",
      "Put controls straight in the toolbar. A wrapper around them breaks how they wrap on phones.",
    ],
  }),
  primitive("selection-bar", {
    name: "Selection bar",
    purpose: "Floats at the bottom of the screen while table rows are selected, with the count, bulk actions and a way to clear.",
    use: "Actions on several table rows at once, such as pausing ten monitors.",
    instead: [
      { when: "For actions on one row", slug: "dropdown-menu" },
      { when: "For search, filters and page actions", slug: "toolbar" },
    ],
    practices: [
      "Show it only while rows are selected.",
      "Keep to a few actions, with a destructive one last that asks to confirm.",
      "Disable select all and clear while a bulk action runs.",
      "On phones, show icons only and set aria-label on each button, because the hidden text gives it no name.",
    ],
  }),
  primitive("timeline", {
    name: "Timeline",
    purpose: "A list of events, newest first, each with a time, a title and a marker tinted by state, as on an incident page.",
    use: "What happened to one thing, in order, such as an incident from detection to resolution.",
    instead: [
      { when: "For a stream of log lines", slug: "log-view" },
      { when: "For records with the same columns", slug: "data-table" },
      { when: "For daily uptime", slug: "uptime-track" },
    ],
    practices: [
      "Give each event its own time. List a log newest first, and a discussion oldest first above its comment box.",
      "Tint the marker by the event's state, and let the icon and title carry the meaning too.",
      "Use an avatar as the marker for events a person wrote, such as comments.",
    ],
  }),
];
