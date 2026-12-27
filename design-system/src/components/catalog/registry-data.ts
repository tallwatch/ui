import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const DATA: CatalogEntry[] = [
  primitive("data-table", {
    name: "Data table",
    purpose: "A sortable table built on TanStack Table, with a menu to hide columns, clickable rows, loading rows and empty states in one frame.",
    extraSources: [
      "packages/ui/src/primitives/table.tsx",
      "packages/ui/src/primitives/table-tree.tsx",
      "packages/ui/src/primitives/data-table-view-options.tsx",
      "packages/ui/src/primitives/data-table-sort-header.tsx",
    ],
  }),
  primitive("chart", {
    name: "Chart",
    purpose: "Charts built on Recharts, with series colors from a config, flat bars, and a matching tooltip and legend.",
  }),
  primitive("chart-skeleton", {
    name: "Chart skeleton",
    purpose: "A loading placeholder shaped like the chart it stands in for, so nothing moves when the data arrives.",
  }),
  primitive("log-view", {
    name: "Log view",
    purpose: "Log lines, newest first: one line of monospaced text each, a stripe for warnings and errors, and new lines held back until the reader asks for them.",
    extraSources: ["packages/ui/src/primitives/log-view-parts.tsx"],
  }),
  primitive("settings-row", {
    name: "Settings row",
    purpose: "One setting per row: the label and description on the left, the control on the right, stacked on small screens.",
  }),
  primitive("toolbar", {
    name: "Toolbar",
    purpose: "The row above a table: a search field, then filters, then actions on the right. On phones the search takes its own row and the rest wraps below it.",
  }),
  primitive("selection-bar", {
    name: "Selection bar",
    purpose: "Floats at the bottom of the screen while table rows are selected, with the count, bulk actions and a way to clear.",
  }),
  primitive("timeline", {
    name: "Timeline",
    purpose: "A list of events in time order, each with a time, a title and a marker tinted by state, as on an incident page.",
  }),
];
