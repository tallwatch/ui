import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const STATUS: CatalogEntry[] = [
  primitive("badge", {
    name: "Badge",
    purpose: "A compact label for a plan, a tag, an outcome or a monitor state, with tints for up, degraded, down, paused and maintenance.",
  }),
  primitive("kpi-cards", {
    name: "KPI cards",
    purpose: "A row of key figures in one card. Each tile leads with the value and how it changed, with its label below. A share of capacity adds a ring.",
  }),
  primitive("uptime-track", {
    name: "Uptime track",
    purpose: "Daily uptime as a row of bars, one per day for up to 90 days, read with the pointer or the arrow keys.",
    extraSources: [
      "packages/ui/src/primitives/uptime-track-day.tsx",
      "packages/ui/src/primitives/uptime-track-readout.tsx",
      "packages/ui/src/primitives/uptime-track-skeleton.tsx",
    ],
  }),
  primitive("usage-meter", {
    name: "Usage meter",
    purpose: "How much of a limit is used, amber near it and red at it: a labeled meter in countable segments, a small one for table rows, and a ring.",
  }),
  primitive("animated-number", {
    name: "Animated number",
    purpose: "A number that rolls digit by digit to each new value, for figures that change in place such as KPIs and usage counts. Built on NumberFlow.",
  }),
  primitive("stacked-bar", {
    extraSources: ["packages/ui/src/primitives/fleet-state-bar.tsx", "packages/ui/src/primitives/stacked-columns.tsx"],
    name: "Stacked bar",
    purpose: "The parts of a whole as segments sized by value, laid out as one bar or as vertical columns for a timeline.",
  }),
  primitive("alert", {
    name: "Alert",
    purpose: "An inline message that stays on the page in a neutral, info, success, warning or danger style, for a state people need to know about.",
  }),
  primitive("sonner", {
    name: "Toast",
    purpose: "A short-lived message that confirms an action someone just took, at the bottom right of the screen. Built on Sonner.",
  }),
  primitive("skeleton", {
    name: "Skeleton",
    purpose: "A placeholder at the exact size of the content it stands in for, so the page does not shift when data loads.",
  }),
  primitive("spinner", {
    name: "Spinner",
    purpose: "Shows that something is loading during a short wait, in an alert, beside a line of text or on its own.",
  }),
];
