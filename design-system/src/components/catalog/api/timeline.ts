import type { ApiDoc } from "../component-doc";

export default {
  Timeline: {
    does: "The frame around the list and what follows it.",
    props: { children: { type: "ReactNode", required: true, does: "One `TimelineList`, and anything under it, such as a button." } },
  },
  TimelineList: {
    does: "The ordered list and the line through it.",
    props: { children: { type: "ReactNode", required: true, does: "Only `TimelineItem` and `TimelineRow` elements, in reading order." } },
  },
  TimelineItem: {
    does: "One event.",
    props: {
      icon: { type: "IconRef", required: true, does: "The icon component, such as `Bell`." },
      title: { type: "ReactNode", required: true, does: "What happened, cut to one line." },
      time: { type: "ReactNode", required: true, does: "When it happened. It never wraps, so keep it short." },
      state: {
        does: "The state after the event. Without it the marker is gray.",
        values: {
          up: "Green. It works, or works again.",
          degraded: "Amber. It works with problems, or someone is on it.",
          down: "Red. It stopped working.",
          maintenance: "Blue. Planned work.",
          paused: "Gray. Nobody is checking it.",
          unknown: "Gray. There is no result yet.",
        },
      },
      actor: { type: "ReactNode", does: "Who did it, in small text under the title." },
      children: { type: "ReactNode", does: "The detail under the title, such as text or links." },
    },
  },
  TimelineRow: {
    does: "A row with a marker and content of your own.",
    props: {
      marker: { type: "ReactNode", required: true, does: "What sits on the line, up to 28px wide, such as an `Avatar`." },
      markerAlign: {
        values: {
          top: "Level with the top of the content, for text.",
          panel: "6px lower, which centers it on the first line of a `Panel`.",
          center: "In the middle of the content, for a single button.",
        },
        default: "top",
      },
      children: { type: "ReactNode", required: true, does: "What the row holds." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/timeline")>;
