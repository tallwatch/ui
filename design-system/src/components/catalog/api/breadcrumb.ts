import type { ApiDoc } from "../component-doc";

export default {
  Breadcrumb: {
    does: "The `nav` around the trail.",
    props: {
      "aria-label": { type: "string", default: '"breadcrumb"', does: "The name of the landmark for screen readers." },
    },
  },
  BreadcrumbList: {
    does: "The ordered list that keeps the trail on one line.",
  },
  BreadcrumbItem: {
    does: "One level of the trail, with room for a button after the name.",
  },
  BreadcrumbLink: {
    does: "A level above the page, drawn as a quiet button. It never shrinks.",
    props: {
      render: { type: "ReactElement", does: "The element to draw as the link, such as your router's `Link`." },
      href: { type: "string", does: "Where the default `a` goes." },
    },
  },
  BreadcrumbPage: {
    does: "The current page. It is not clickable, and a long name is cut short.",
  },
  BreadcrumbSeparator: {
    does: "The arrow between two items, hidden from screen readers.",
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/breadcrumb")>;
