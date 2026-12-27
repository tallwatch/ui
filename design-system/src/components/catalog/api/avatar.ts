import type { ApiDoc } from "../component-doc";

export default {
  Avatar: {
    does: "The square frame. It keeps its size while a photo loads.",
    props: {
      size: {
        values: {
          xs: "16px, for a favicon in a line of text.",
          sm: "24px, for tables, menus and lists.",
          default: "32px, for settings rows and headers.",
          lg: "40px, for the logo of a workspace or a page.",
          xl: "56px, for the one thing a page is about.",
        },
        default: "default",
      },
    },
  },
  AvatarImage: {
    does: "The photo, logo or favicon, cropped to the square.",
    props: {
      src: { type: "string", does: "The address of the image. The fallback stays when it is missing or fails to load." },
      alt: { type: "string", does: "The name, or an empty string when the name is written beside the avatar." },
      onLoadingStatusChange: {
        type: '(status: "idle" | "loading" | "loaded" | "error") => void',
        does: "Runs as the image loads or fails.",
      },
      keepMounted: {
        type: "boolean",
        default: "false",
        does: "Keeps the `img` in the page from the start. Set it when `render` is an image component, such as `next/image`.",
      },
    },
  },
  AvatarFallback: {
    does: "What shows while there is no photo.",
    props: {
      children: {
        type: "ReactNode",
        does: "The name, as one string, draws a picture. Anything else shows as it is, such as an icon, and so does `{first} {last}`.",
      },
      kind: {
        values: { person: "Draws a face.", org: "Draws a field of color, for a workspace or a company." },
        default: "person",
      },
      delay: { type: "number", default: "0", does: "Milliseconds to wait before the fallback shows, so it does not flash before a fast photo." },
    },
  },
  AvatarGroup: { does: "Overlaps the avatars inside it." },
  AvatarGroupCount: { does: "How many are not shown, as the last square of a group." },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/avatar")>;
