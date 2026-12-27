import type { ApiDoc } from "../component-doc";

export default {
  StackedBar: {
    does: "One bar split into parts, sized by their share of the total. With no values it shows an empty track.",
    props: {
      segments: {
        type: "{ key: string; label: string; value: number; display: string; fill: string; render?: ReactElement }[]",
        required: true,
        does: "The parts, in order. A part at 0 is left out. `display` is the value people read, `fill` is a background class and `render` makes the part a link.",
      },
      label: { type: "string", does: "Names the bar and turns on tooltips and links." },
      orientation: {
        values: {
          horizontal: "An 8px tall bar, as wide as its parent.",
          vertical: "Fills the width and height of its parent, with the first part on top.",
        },
        default: "horizontal",
      },
    },
  },
  FleetStateBar: {
    does: "A `StackedBar` for monitor states, in the order down, degraded, up, paused, pending.",
    props: {
      counts: {
        type: 'Partial<Record<"up" | "degraded" | "down" | "paused" | "unknown", number>>',
        required: true,
        does: "How many monitors are in each state. `unknown` shows as Pending. With no monitors it draws nothing.",
      },
      link: { type: "(state: MonitorState) => ReactElement", does: "Returns an empty link to the monitors in that state." },
    },
  },
  StackedColumns: {
    does: "A 96px tall row of vertical bars, with one tooltip each. The column with the largest total is full height.",
    props: {
      label: { type: "string", required: true, does: "Names the row for screen readers." },
      columns: {
        type: "{ key: string; label: string; segments: StackedBarSegment[]; tooltip: ReactNode; onSelect?: () => void }[]",
        required: true,
        does: "The columns, oldest first. Screen readers read `label`, and `tooltip` shows on hover and focus.",
      },
    },
  },
} satisfies ApiDoc<
  typeof import("@tallwatch/ui/primitives/stacked-bar") &
    typeof import("@tallwatch/ui/primitives/fleet-state-bar") &
    typeof import("@tallwatch/ui/primitives/stacked-columns")
>;
