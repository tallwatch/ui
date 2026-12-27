import type { ApiDoc } from "../component-doc";

export default {
  Accordion: {
    does: "Holds which rows are open.",
    props: {
      variant: {
        values: {
          default: "Filled rows with an arrow.",
          plain: "A line between rows, and no arrow.",
        },
        default: "default",
      },
      multiple: { type: "boolean", default: "false", does: "Lets several rows stay open." },
      value: { type: "string[]", does: "The open rows, when you hold them in state. It is a list even for one row." },
      defaultValue: { type: "string[]", does: "The rows open at first." },
      onValueChange: { type: "(value: string[]) => void", does: "Runs with every open row when one opens or closes." },
      disabled: { type: "boolean", default: "false", does: "Turns off every row and hides the arrows." },
      hiddenUntilFound: { type: "boolean", default: "false", does: "Lets the browser's page search find text in closed rows and open them." },
    },
  },
  AccordionItem: {
    does: "One row with its content.",
    props: {
      value: { type: "string", does: "The name of the row in `value` and `defaultValue`." },
      disabled: { type: "boolean", default: "false", does: "Turns off the row and hides its arrow." },
    },
  },
  AccordionTrigger: { does: "The row people press, as a button inside an `h3`." },
  AccordionContent: {
    does: "What the row opens, in muted text.",
    props: {
      keepMounted: { type: "boolean", default: "false", does: "Keeps the content in the page while the row is closed." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/accordion")>;
