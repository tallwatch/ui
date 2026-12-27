import type { ApiDoc } from "../component-doc";

export default {
  Toolbar: {
    does: "The row. Controls wrap to a new line when they run out of room.",
    props: {
      label: { type: "string", does: "Turns the row into a named group for screen readers. Leave it out for a single control." },
    },
  },
  ToolbarSearch: {
    does: "The search field. On phones it takes a line of its own.",
    props: {
      value: { type: "string", required: true, does: "The search text, which you hold in state." },
      onValueChange: { type: "(next: string) => void", required: true, does: "Runs on every key, so wait for a pause before you send a request." },
      label: { type: "string", required: true, does: "Names the field for screen readers. It is not shown." },
      placeholder: { type: "string", does: "What the search looks at, such as a name or an email." },
      shortcut: { type: "ReactNode", does: "A key hint at the end of the field, usually a `Kbd`. It hides on phones and while there is text." },
      id: { type: "string", does: "The `id` of the input, so a shortcut can focus it." },
    },
  },
  ToolbarActions: {
    does: "Buttons pushed to the end of the row. Put it last.",
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/toolbar")>;
