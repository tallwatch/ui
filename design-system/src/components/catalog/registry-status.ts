import type { CatalogEntry } from "./registry.ts";
import { primitive } from "./registry-helpers.ts";

export const STATUS: CatalogEntry[] = [
  primitive("badge", {
    name: "Badge",
    purpose: "A compact label for a plan, a tag, an outcome or a monitor state, with tints for up, degraded, down, paused and maintenance.",
    use: "The state, plan or type of a thing in a word or two, beside its name or in a table cell.",
    instead: [
      { when: "For a message with a next step", slug: "alert" },
      { when: "For something people click to choose", slug: "toggle-group" },
      { when: "For a shortcut key", slug: "kbd" },
    ],
    practices: [
      "Use the monitor-state tints only for monitor states, and always show the state's name.",
      "Use the feedback intents for other outcomes, such as a failed delivery or a paid invoice.",
      "Use the secondary or outline style for counts, plans and tags.",
      "Put one badge in a table cell. Anything longer is a sentence, not a label.",
      "States and intents draw their own mark. Pass an icon only to replace it, or null to leave it out.",
    ],
  }),
  primitive("kpi-cards", {
    name: "KPI cards",
    purpose: "A row of key figures in one card. Each tile leads with the value and how it changed, with its label below. A share of capacity adds a ring.",
    use: "The two to four numbers a page is about, where the change since last time matters.",
    instead: [
      { when: "For a trend", slug: "chart" },
      { when: "For how much of a plan is used", slug: "usage-meter" },
      { when: "For one number inside a sentence or a panel", slug: "animated-number" },
    ],
    practices: [
      "Show two to four tiles, and only numbers that make someone do something.",
      "Say which direction is good: the arrow shows the direction and its color whether it is good, so a drop in errors reads as good news.",
      "Set a threshold so small changes read as no change.",
      "Keep tiles read-only. Show the trend in a chart below them, and put links to the detail in the page around them.",
      "Pass the value as a number, or null when it is missing: the tile formats it, and shows a dash for null.",
    ],
  }),
  primitive("uptime-track", {
    name: "Uptime track",
    purpose: "Daily uptime as a row of bars, one for each of the last 90 days, read with the pointer or the arrow keys.",
    extraSources: [
      "packages/ui/src/primitives/uptime-track-day.tsx",
      "packages/ui/src/primitives/uptime-track-readout.tsx",
      "packages/ui/src/primitives/uptime-track-skeleton.tsx",
    ],
    use: "One thing's uptime day by day, on a status page or in a list of monitors.",
    instead: [
      { when: "For response times or other measures", slug: "chart" },
      { when: "For what happened on one day", slug: "timeline" },
    ],
    practices: [
      "Use the compact style in dense rows, such as a list of monitors, with the same 90 days as the full one.",
      "Link days that had incidents to those incidents.",
      "On public status pages, show up and down only and count degraded time as up.",
      "Tell states apart by text as well as color: the readout names each day's state.",
    ],
  }),
  primitive("usage-meter", {
    name: "Usage meter",
    purpose: "Plan usage as countable segments that turn amber in the last fifth and red at the limit, with an upgrade action at the cap.",
    use: "How much of a limit is used: monitors on a plan, or CPU and disk on a server.",
    instead: [
      { when: "For the parts of one total", slug: "stacked-bar" },
      { when: "For a measure over time", slug: "chart" },
      { when: "For a number with no limit", slug: "kpi-cards" },
    ],
    practices: [
      "Hide it on unlimited plans.",
      "Show what is left once usage passes 80%, and an upgrade action only at the limit.",
      "Keep small limits countable, one segment per unit, so people can see each one.",
      "In a table row, show a percentage such as CPU or disk with the inline meter, never bare text, and put the amounts in its hover detail.",
    ],
  }),
  primitive("region-vote-strip", {
    name: "Region vote strip",
    purpose: "One mark for what each region reported in the latest round of checks, with every region's result on hover.",
    use: "What each region saw in one round of checks, on a monitor or an incident.",
    instead: [
      { when: "For one state in all", slug: "badge" },
      { when: "For results over time", slug: "uptime-track" },
    ],
    practices: [
      "Label regions with their codes, not with flags.",
      "Show a region with no result yet as Pending, never as up.",
      "Let the marks show the split, and put each region's detail in the hover card rather than a count.",
    ],
  }),
  primitive("animated-number", {
    name: "Animated number",
    purpose: "A number that rolls digit by digit to each new value, for figures that change in place such as KPIs and usage counts. Built on NumberFlow.",
    use: "A number that changes in place while people look at it, such as a live count.",
    instead: [
      { when: "For a headline figure with its change", slug: "kpi-cards" },
      { when: "For a share of a limit", slug: "usage-meter" },
    ],
    practices: [
      "Keep numbers in tables, logs and timestamps as plain text.",
      "Round the value the way the product rounds it before passing it in.",
      "Animate one figure at a time. A screen full of rolling numbers is hard to read.",
    ],
  }),
  primitive("stacked-bar", {
    extraSources: ["packages/ui/src/primitives/fleet-state-bar.tsx", "packages/ui/src/primitives/stacked-columns.tsx"],
    name: "Stacked bar",
    purpose: "The parts of a whole as segments sized by value, laid out as one bar or as vertical columns for a timeline.",
    use: "The parts of one total, such as how many monitors are up, degraded and down.",
    instead: [
      { when: "For one value against a limit", slug: "usage-meter" },
      { when: "For exact values or many series", slug: "chart" },
    ],
    practices: [
      "Use status colors for parts that are states and chart colors for categories, such as timing phases.",
      "Make a part a link when it leads to a filtered list, such as the monitors that are down.",
      "Use vertical columns for a timeline, with one tooltip per column.",
      "Let zero values drop out. A bar with nothing in it shows an empty track.",
    ],
  }),
  primitive("alert", {
    name: "Alert",
    purpose: "An inline message that stays on the page in a neutral, info, success, warning or danger style, for a state people need to know about.",
    use: "Something that stays true on the page until it is dealt with, such as a channel that stopped working.",
    instead: [
      { when: "To confirm an action someone just took", slug: "sonner" },
      { when: "When there is nothing to show", slug: "empty" },
      { when: "For an error in one field", slug: "field" },
      { when: "For the state of one thing", slug: "badge" },
    ],
    practices: [
      "Pick the style by consequence: warning when work can continue, danger when something failed or blocks work.",
      "Lead with a short title, then one line on what to do next.",
      "Let the color styles draw their own icon. Pass one only to the neutral style, used for hints and offers.",
      "Put a ghost Dismiss button first, then one outline button for the fix.",
    ],
  }),
  primitive("sonner", {
    name: "Toast",
    purpose: "A short-lived message that confirms an action someone just took, in success, warning or error styles. Built on Sonner.",
    use: "The result of an action someone just took, such as a saved channel or a delete that failed.",
    instead: [
      { when: "For a problem that is still true", slug: "alert" },
      { when: "For an error in one field", slug: "field" },
      { when: "To ask before something happens", slug: "alert-dialog" },
    ],
    practices: [
      "Report something once. When a toast says it, the dialog does not repeat it.",
      "Title it with what happened, such as Couldn't save channel, and put the server's reason in the description.",
      "Use the warning style with an upgrade action when a plan limit blocks an action.",
      "Mount one toaster at the root of the app.",
    ],
  }),
  primitive("skeleton", {
    name: "Skeleton",
    purpose: "A placeholder at the exact size of the content it stands in for, so the page does not shift when data loads.",
    use: "Content that takes a moment to load and whose shape is known, such as a panel of settings.",
    instead: [
      { when: "For a short wait with no shape", slug: "spinner" },
      { when: "For a chart", slug: "chart-skeleton" },
      { when: "When loading failed, or there is nothing", slug: "empty" },
    ],
    practices: [
      "Put it in a wrapper sized exactly like the content it replaces. It fills the wrapper, so nothing shifts when data arrives.",
      "Keep labels and headings as real text. Only the values become skeletons.",
      "Use the table and chart skeletons rather than drawing those shapes by hand.",
      "Show it only while loading. When the request fails, show the failed state instead.",
      "Change it in the same edit as the layout it stands in for.",
    ],
  }),
  primitive("spinner", {
    name: "Spinner",
    purpose: "Shows that something is loading during a short wait, in an alert, beside a line of text or on its own.",
    use: "A short wait with no shape to hold, such as a search that is running.",
    instead: [
      { when: "For a section or page that loads", slug: "skeleton" },
      { when: "For a button that saves or sends", slug: "action-button" },
    ],
    practices: [
      "Show one spinner per wait, beside the thing that is waiting.",
      "Say what is loading in text beside it when the wait can pass a second or two.",
      "Give it a label only when no visible text says what is loading.",
    ],
  }),
];
