import type { ApiDoc } from "../component-doc";

export default {
  CodeView: {
    does: "The whole block from one string, with highlighting, a copy button and an optional title.",
    props: {
      code: { type: "string", required: true, does: "What to show and copy." },
      language: {
        type: "string",
        default: '"json"',
        does: "One of `bash`, `css`, `diff`, `html`, `javascript`, `json`, `jsx`, `markdown`, `python`, `sql`, `tsx`, `typescript`, `yaml` or `ansi`. Anything else shows as plain text.",
      },
      title: { type: "string", does: "The text of the header, such as a file name." },
      variant: {
        values: {
          default: "A raised surface in a tinted tray.",
          embedded: "One flat surface with square corners, to fill a panel or a dialog.",
          destructive: "Red text and border, for a failure.",
        },
        default: "default",
      },
      size: {
        values: { default: "14px type.", sm: "12px type, for detail such as a response body." },
        default: "default",
      },
      wrap: { type: "boolean", default: "false", does: "Breaks long lines instead of scrolling sideways." },
      lineNumbers: { type: "boolean", default: "false", does: "Numbers the lines. The numbers are left out when people copy the code." },
      copyable: { type: "boolean", default: "true", does: "Shows the copy button, beside a single untitled line and in the header of any other block." },
      maxHeight: {
        does: "The height at which the code starts to scroll.",
        values: {
          sm: "256px.",
          lg: "640px.",
          parent: "The room its flex column has left.",
          none: "No limit.",
        },
        default: "lg",
      },
    },
  },
  CodeBlock: {
    does: "The tray around the parts, with no height limit of its own.",
    props: {
      variant: {
        values: { default: "A tinted tray.", embedded: "One flat surface with square corners.", destructive: "Red text and border." },
        default: "default",
      },
      size: { values: { default: "14px type.", sm: "12px type." }, default: "default" },
    },
  },
  CodeBlockHeader: { does: "The row above the code." },
  CodeBlockTitle: { does: "What the code is, cut to one line, with an optional icon first." },
  CodeBlockActions: { does: "The buttons at the end of the header, or beside the code." },
  CodeBlockContent: {
    does: "The surface that scrolls. It takes a string or one `CodeBlockLine` per line, and highlights nothing.",
    props: {
      wrap: { type: "boolean", default: "false", does: "Breaks long lines instead of scrolling sideways." },
      lineNumbers: { type: "boolean", default: "false", does: "Numbers each `CodeBlockLine`. A plain string gets no numbers." },
    },
  },
  CodeBlockLine: { does: "One line of code. An empty one keeps its height." },
  InlineCode: { does: "A name or a value inside a sentence." },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/code-block")>;
