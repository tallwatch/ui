import type { ApiDoc } from "../component-doc";

export default {
  InputOTP: {
    does: "One text field, drawn as the boxes you put inside.",
    props: {
      maxLength: { type: "number", required: true, does: "How many characters the code has. Render one `InputOTPSlot` for each." },
      value: { type: "string", does: "The code so far, when you hold it in state." },
      onChange: { type: "(value: string) => void", does: "Runs on every change." },
      onComplete: { type: "(value: string) => void", does: "Runs when the last box is filled." },
      pattern: { type: "string", default: '"^\\d+$"', does: "A regular expression the code so far has to match. Other input is ignored." },
      pasteTransformer: { type: "(pasted: string) => string", does: "Cleans a paste before `pattern` checks it. The default removes spaces and hyphens." },
      inputMode: { type: "string", default: '"numeric"', does: "The keyboard on a phone." },
      autoComplete: { type: "string", default: '"one-time-code"', does: "Lets the browser offer a code from a text message. Use `off` for a code from elsewhere." },
      readOnly: { type: "boolean", default: "false", does: "Refuses typing and keeps the focus." },
      disabled: { type: "boolean", default: "false", does: "Fades the boxes and drops the focus." },
      "aria-invalid": { type: "boolean", does: "Draws the error border on the boxes." },
    },
  },
  InputOTPGroup: {
    does: "Boxes that belong together, 8px apart. Groups are 20px apart.",
  },
  InputOTPSlot: {
    does: "One box. The boxes share the width of the container, so set the width there.",
    props: {
      index: { type: "number", required: true, does: "Which character it shows, counted from 0 across all groups." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/input-otp")>;
