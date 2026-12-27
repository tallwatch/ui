import type { ApiDoc } from "../component-doc";

export default {
  LogView: {
    does: "The frame around the list, with the pill for new rows.",
    props: {
      label: { type: "string", required: true, does: "The name screen readers give the list, such as `Server logs`. It is not shown." },
      state: { type: "ReactNode", does: "Shown in place of the rows and the pill." },
      waiting: { type: "number", default: "0", does: "How many new rows you hold back. Above 0, a pill at the top of the list shows the count." },
      waitingLabel: { type: "(count: number) => string", does: "The text of the pill. Without it the pill shows the count and the word new." },
      onShowWaiting: { type: "() => void", does: "Runs when someone presses the pill, before the list scrolls to its top." },
      onTopChange: { type: "(atTop: boolean) => void", does: "Runs when the top of the list scrolls out of view or back in." },
    },
  },
  LogMarker: {
    does: "A tinted row between lines that says something about the list.",
    props: {
      badge: { type: "string", required: true, does: "One word at the start of the row, such as `Live`." },
      children: { type: "ReactNode", required: true, does: "The text after the badge." },
    },
  },
  LogRow: {
    does: "One line, 32px tall. With `onOpen` it is a button.",
    props: {
      level: {
        values: {
          info: "No stripe, for most lines.",
          warning: "A 2px amber stripe at the start of the row.",
          error: "A 2px red stripe at the start of the row.",
        },
        default: "info",
      },
      active: { type: "boolean", default: "false", does: "Marks the line whose details are open." },
      fresh: { type: "boolean", default: "false", does: "Fades the row in, for one that arrives after the first load." },
      onOpen: { type: "() => void", does: "Runs on a click, Enter or Space, but not on a click that ends a text selection." },
    },
  },
  LogTime: {
    does: "The time to the millisecond, in the reader's time zone. Hover shows it as a timestamp, in UTC and as relative time.",
    props: {
      iso: { type: "string", required: true, does: "The time as an ISO 8601 string." },
    },
  },
  LogCell: {
    does: "One column of a row.",
    props: {
      width: { type: "number", does: "The least width, in characters. A cell without it takes the rest of the row." },
      align: {
        values: { start: "For text.", end: "For numbers, so their digits line up." },
        default: "start",
      },
      muted: { type: "boolean", default: "false", does: "Grays the text, for values people read second." },
    },
  },
  LogLoadMore: {
    does: "Three placeholder rows that ask for the next page 240px before they scroll into view.",
    props: {
      hasMore: { type: "boolean", required: true, does: "Whether older rows exist. When `false` it renders nothing." },
      loading: { type: "boolean", required: true, does: "Whether a page is loading, which stops another request." },
      onLoadMore: { type: "() => void", required: true, does: "Loads the next page. Wrap it in `useCallback`: a new function on every render can call it again." },
    },
  },
  LogSkeleton: {
    does: "Placeholder rows as tall as real ones, for `state`. Screen readers skip them.",
    props: {
      rows: { type: "number", default: "10", does: "How many rows to draw. Match the first page, so the layout does not jump." },
    },
  },
} satisfies ApiDoc<
  typeof import("@tallwatch/ui/primitives/log-view") & typeof import("@tallwatch/ui/primitives/log-view-parts")
>;
