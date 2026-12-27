import type { ApiDoc } from "../component-doc";

export default {
  Toaster: {
    does: "The place toasts show up. Without it, `toast()` shows nothing.",
    props: {
      position: {
        values: {
          "top-left": "The top left corner.",
          "top-center": "The middle of the top edge.",
          "top-right": "The top right corner.",
          "bottom-left": "The bottom left corner.",
          "bottom-center": "The middle of the bottom edge.",
          "bottom-right": "The bottom right corner.",
        },
        default: "bottom-right",
      },
      duration: { type: "number", default: "4000", does: "How long each toast stays, in milliseconds." },
      visibleToasts: { type: "number", default: "3", does: "How many show at once." },
      mobileOffset: {
        type: "number | string | { top, right, bottom, left }",
        default: "16",
        does: "The space to the edges below 600px. Raise `bottom` when a bar is fixed there.",
      },
      hotkey: { type: "string[]", default: '["altKey", "KeyT"]', does: "The keys that move focus to the toasts, as `KeyboardEvent` fields and codes." },
      toastOptions: { type: "ToastOptions", does: "Replaces the options that give toasts their look, so passing it removes the styling." },
    },
  },
  "toast()": {
    does: "Shows a toast with no icon and returns its id. Every kind below takes the same title and options.",
    props: {
      title: { type: "ReactNode", required: true, does: "The first argument. The options go in an object after it." },
      description: { type: "ReactNode", does: "A second line, for the reason or for what happens next." },
      action: {
        type: "{ label: ReactNode; onClick: (event) => void }",
        does: "The main button. The toast closes after a click, unless the handler calls `event.preventDefault()`.",
      },
      cancel: { type: "{ label: ReactNode; onClick: (event) => void }", does: "A quiet button that closes the toast." },
      duration: { type: "number", default: "4000", does: "How long it stays, in milliseconds. `Infinity` keeps it until someone dismisses it." },
      id: { type: "string | number", does: "Names the toast. A second call with the same id changes the one on screen." },
      position: { type: "Position", does: "Shows this one toast in another place." },
      onDismiss: { type: "(toast) => void", does: "Runs when someone swipes the toast away or `toast.dismiss()` closes it." },
      onAutoClose: { type: "(toast) => void", does: "Runs when the time is up." },
    },
  },
  "toast.success()": { does: "A green check, for an action that worked." },
  "toast.info()": { does: "A blue circle with an i, for news." },
  "toast.warning()": { does: "An amber triangle, for an action that was blocked or worked only in part." },
  "toast.error()": { does: "A red circle with a cross, for an action that failed." },
  "toast.loading()": { does: "A spinner. It stays until you call another kind with its id, or dismiss it." },
  "toast.promise()": {
    does: "Shows a loading toast and turns it into a success or an error. It takes the options above too.",
    props: {
      promise: { type: "Promise | () => Promise", required: true, does: "The first argument: the work, or a function that starts it." },
      loading: { type: "ReactNode", does: "The title while it runs. Without it nothing shows until the promise settles." },
      success: { type: "ReactNode | (data) => ReactNode", does: "The title when it worked." },
      error: { type: "ReactNode | (error) => ReactNode", does: "The title when it failed. Return an object with `message` and `description` to add the reason." },
    },
  },
  "toast.dismiss()": { does: "Closes the toast with the id you pass, or all of them." },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/sonner")>;
