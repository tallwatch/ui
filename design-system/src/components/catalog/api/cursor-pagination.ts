import type { ApiDoc } from "../component-doc";

export default {
  CursorPagination: {
    does: "The range on screen, an optional rows per page select, and the Previous and Next buttons. It keeps no state, and renders nothing when there are no rows and no other page.",
    props: {
      page: { required: true, type: "number", does: "The page on screen, counted from 1." },
      count: { required: true, type: "number", does: "How many rows this page has." },
      pageSize: { required: true, type: "number", does: "The most rows a page holds. It has to match what you ask the API for." },
      noun: { required: true, type: "string", does: "The plural name of the items. It shows when there is no `total`, and when the page is empty." },
      total: { type: "number", does: "How many items there are on all pages." },
      hasPrev: { required: true, type: "boolean", does: "Whether there is a page before this one." },
      hasNext: { required: true, type: "boolean", does: "Whether there is a page after this one." },
      isFetching: { required: true, type: "boolean", does: "Disables both buttons while a page loads. They stay focusable." },
      onPrev: { required: true, type: "() => void", does: "Runs when someone presses Previous." },
      onNext: { required: true, type: "() => void", does: "Runs when someone presses Next." },
      pageSizeOptions: { type: "readonly number[]", does: "The sizes in the rows per page select. Pass `onPageSizeChange` too, or it does not show." },
      onPageSizeChange: { type: "(pageSize: number) => void", does: "Runs when someone picks a size." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/cursor-pagination")>;
