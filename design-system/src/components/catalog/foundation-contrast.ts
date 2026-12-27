import type { ContrastPair } from "./theme-tokens.ts";

const STATES = ["up", "degraded", "down", "paused", "unknown", "maintenance"] as const;
const stateText = (state: (typeof STATES)[number]) =>
  state === "paused" || state === "unknown" ? "muted-foreground" : `status-${state}-foreground`;

/** The pairings the components draw. `gap` marks one that is below its floor and says so on the page. */
export const CONTRAST_PAIRS: readonly ContrastPair[] = [
  { pair: "Body text", where: "foreground on card", floor: 4.5, layers: [["foreground", "card"]] },
  {
    pair: "Muted text",
    where: "muted-foreground on card and on muted",
    floor: 4.5,
    layers: [
      ["muted-foreground", "card"],
      ["muted-foreground", "muted"],
    ],
  },
  { pair: "Link", where: "text-primary on card", floor: 4.5, layers: [["link", "card"]] },
  { pair: "Primary button", where: "primary-foreground on primary", floor: 4.5, layers: [["primary-foreground", "primary"]] },
  {
    pair: "Secondary button",
    where: "secondary-foreground on secondary",
    floor: 4.5,
    layers: [["secondary-foreground", "secondary"]],
  },
  {
    pair: "Destructive button",
    where: "destructive on its own tint",
    floor: 4.5,
    layers: [["destructive", "destructive/10", "card"]],
    darkLayers: [["destructive", "destructive/20", "card"]],
    gap: "Known gap in the light theme.",
  },
  {
    pair: "Status badge text",
    where: "each state on its tint",
    floor: 4.5,
    layers: STATES.map((state) => [stateText(state), `status-${state}/12`, "card"] as const),
  },
  {
    pair: "Status mark",
    where: "each solid status color on card",
    floor: 3,
    layers: STATES.map((state) => [`status-${state}`, "card"] as const),
  },
  { pair: "Switch that is off", where: "its outline on card", floor: 3, layers: [["muted-foreground/80", "card"]] },
  {
    pair: "Focus ring",
    where: "ring at 50% on card",
    floor: 3,
    layers: [["ring/50", "card"]],
    gap: "Known gap. The ring is 3px wide, and most controls darken their border with it.",
  },
  {
    pair: "Field border",
    where: "input on card",
    floor: 3,
    layers: [["input", "card"]],
    gap: "Known gap. A field also has a shadow and a visible label.",
  },
];
