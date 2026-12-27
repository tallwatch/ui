import type { ApiDoc } from "../component-doc";

export default {
  KbdGroup: {
    does: "Keeps the keys of one shortcut together, 4px apart.",
    props: {
      children: { type: "ReactNode", does: "The keys, and a few words after them if you like." },
    },
  },
  Kbd: {
    does: "One key.",
    props: {
      children: { type: "ReactNode", does: "The name of the key, or an icon with hidden text." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/kbd")>;
