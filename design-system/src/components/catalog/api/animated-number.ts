import type { ApiDoc } from "../component-doc";

export default {
  AnimatedNumber: {
    does: "The figure, written the US way. Its digits roll up when it grows and down when it shrinks.",
    props: {
      value: { type: "number", required: true, does: "The figure. Show your own dash when there is none." },
      format: {
        type: "Intl.NumberFormatOptions",
        does: "How to write the figure, except scientific and engineering notation. Set `minimumFractionDigits` to keep the decimals in place as the value changes.",
      },
      suffix: { type: "string", does: "Text after the figure, such as `%`. It does not scale the number." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/animated-number")>;
