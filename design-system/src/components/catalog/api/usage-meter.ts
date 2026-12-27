import type { ApiDoc } from "../component-doc";

export default {
  UsageMeter: {
    does: "A labeled count against a limit, as wide as its parent.",
    props: {
      label: { type: "string", required: true, does: "What the limit is for. It is shown above the meter." },
      value: { type: "number", required: true, does: "How much is used. It may be more than `max`." },
      max: { type: "number", required: true, does: "The limit, as a whole number. A limit of 0 counts as reached." },
      unit: { type: "string", required: true, does: "The plural noun after the figures, such as monitors." },
      action: { type: "ReactNode", does: "A link or button that shows once the limit is reached." },
    },
  },
  InlineMeter: {
    does: "A small meter and a percentage on one line, for a table cell or a list row.",
    props: {
      label: { type: "string", required: true, does: "Names the meter for screen readers. It is not shown." },
      value: { type: "number | null", required: true, does: "A percentage, rounded and kept between 0 and 100. `null` shows a dash." },
      detail: { type: "string", does: "The amounts behind the percentage, shown on hover." },
    },
  },
  RingMeter: {
    does: "A 40px ring for one percentage.",
    props: {
      label: { type: "string", required: true, does: "Names the meter for screen readers. It is not shown." },
      value: { type: "number | null", required: true, does: "A percentage, rounded and kept between 0 and 100. `null` draws an empty ring." },
      of: { type: "string", does: "What the percentage is a share of, when that is not a limit, such as 24h peak. Screen readers hear 40% of 24h peak." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/usage-meter")>;
