import type { ApiDoc } from "../component-doc";

export default {
  Empty: {
    does: "Centers the message in the space it is given.",
    props: {
      size: {
        values: { default: "48px of padding, for a page.", sm: "24px at the sides and 40px above and below, for a panel." },
        default: "default",
      },
      role: { type: "string", does: "Set it to `status` when the message replaces content." },
    },
  },
  EmptyWall: {
    does: "Two rows of icon tiles that fade out at the sides.",
    props: {
      icons: { required: true, type: "ReactNode[]", does: "13 icons, seven over six. Any after the 13th are left out." },
    },
  },
  EmptyHeader: { does: "Groups the icon, title and description." },
  EmptyMedia: { does: "One icon in a 40px gray square." },
  EmptyTitle: { does: "What is missing, in a few words." },
  EmptyDescription: { does: "One sentence on why, or what to do next." },
  EmptyContent: { does: "The next step, such as a button." },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/empty")>;
