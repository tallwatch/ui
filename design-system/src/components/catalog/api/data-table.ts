import type { ApiDoc } from "../component-doc";

type Parts = typeof import("@tallwatch/ui/primitives/data-table") &
  typeof import("@tallwatch/ui/primitives/data-table-sort-header") &
  typeof import("@tallwatch/ui/primitives/data-table-view-options") &
  typeof import("@tallwatch/ui/primitives/table") &
  typeof import("@tallwatch/ui/primitives/table-tree");

export default {
  "createAppColumnHelper()": {
    does: "Returns typed helpers for columns: `accessor` for a column that shows a field, `display` for one that does not, such as a menu of actions.",
    props: {
      header: { type: "string | (context) => ReactNode", does: "The heading. Return a `SortHeader` to let people sort by the column." },
      cell: { type: "(context) => ReactNode", does: "What the cell shows. The default is the raw value." },
      enableSorting: { type: "boolean", default: "true", does: "Set it to `false` and `SortHeader` shows the label with no button." },
      sortFn: {
        type: '"alphanumeric" | "basic" | "datetime" | function',
        does: "How values compare. Set `alphanumeric` for names, because it ignores case and puts 2 before 10.",
      },
      sortUndefined: { type: '"first" | "last"', does: "Keeps rows with no value at one end, whichever way the column is sorted." },
      enableHiding: { type: "boolean", default: "true", does: "Set it to `false` to leave the column out of the Columns menu." },
    },
  },
  "useAppTable()": {
    does: "Creates the table from your rows and columns. It holds the sorting and the hidden columns.",
    props: {
      data: { required: true, type: "T[]", does: "The rows. Each needs an `id`, or pass `getRowId`." },
      columns: { required: true, type: "ColumnDef[]", does: "The columns, from the column helper. New cell functions make React replace every cell, which drops focus." },
      enableSorting: { type: "boolean", default: "true", does: "Set it to `false` to turn sorting off for every column." },
      initialState: { type: "{ sorting?, columnVisibility? }", does: "The sort and the hidden columns to start with." },
      getRowId: { type: "(row: T) => string", default: "row.id", does: "Where the key of each row comes from." },
    },
  },
  DataTableFrame: {
    does: "The rounded border around the table, or around a message in its place.",
    props: {
      toolbar: { type: "ReactNode", does: "Sits above the frame, for search, filters and the Columns menu." },
      footer: { type: "ReactNode", does: "Sits under the frame, for a `DataTableFooter` or a `CursorPagination`." },
    },
  },
  DataTable: {
    does: "Draws the headings and rows of a table made with `useAppTable`. When it is too wide, it scrolls sideways inside the frame.",
    props: {
      table: { required: true, type: "DataTableApi<T>", does: "What `useAppTable` returned." },
      columns: { type: "Record<string, DataTableColumnProps>", does: "The look of each column by its id: `align`, `tone`, `width`, `wrap` and `weight`, as listed under `TableCell`." },
      onRowClick: { type: "(row: DataTableRow<T>) => void", does: "Runs on a click anywhere in the row, with your data in `row.original`. Checkboxes and menus in the row need `stopPropagation`." },
      isRowActive: { type: "(row: DataTableRow<T>) => boolean", does: "Fills the rows that are selected, or open in a side panel." },
      rows: { type: "DataTableRow<T>[]", does: "Draws these rows instead of all of them, such as one page of `table.getRowModel().rows`." },
      rowsAfter: { type: "ReactNode", does: "Rows added at the end, such as `TableSkeletonRows` while more load." },
    },
  },
  DataTableFooter: {
    does: "A line of small gray text for the frame's `footer`. Two children sit at opposite ends.",
  },
  SortHeader: {
    does: "The heading of a sortable column: a button with an arrow for the order.",
    props: {
      column: { required: true, type: "Column", does: "The `column` that the `header` function receives." },
      label: { required: true, type: "string", does: "The heading people read." },
    },
  },
  DataTableViewOptions: {
    does: "The Columns button and its menu of columns to show or hide.",
    props: {
      table: { required: true, type: "DataTableApi<T>", does: "The same table you pass to `DataTable`." },
      labels: { type: "Record<string, string>", does: "Names for the menu by column id. Without one, people see the id." },
    },
  },
  Table: { does: "A plain table for rows you write yourself. It scrolls sideways when it does not fit." },
  TableHeader: { does: "Holds the row of headings." },
  TableHead: {
    does: "One heading. It takes the same props as `TableCell`, so give both the same `align` and `width`.",
    props: {
      "aria-sort": { type: '"ascending" | "descending"', does: "Announces how the column is sorted." },
    },
  },
  TableBody: { does: "Holds the rows." },
  TableRow: {
    does: "One row, 44px tall or more.",
    props: {
      interactive: { type: "boolean", default: "false", does: "Shows a pointer cursor. Pass it with an `onClick` for the row." },
      "data-selected": { type: "true | undefined", does: "Fills the row. Pass `undefined` when it is not selected, because `false` still counts as set." },
    },
  },
  TableCell: {
    does: "One cell. Text stays on one line unless you set `wrap`.",
    props: {
      align: { values: { start: "Left, for text.", center: "Centered.", end: "Right, so the digits of numbers line up." }, default: "start" },
      tone: { values: { default: "Normal text.", muted: "Gray, for details beside the name." }, default: "default" },
      width: {
        values: {
          auto: "Fits its content, then shares the space left over.",
          shrink: "Only as wide as its content, for a checkbox or a menu.",
          xs: "40px, or wider if the content is.",
          md: "160px, or wider if the content is.",
          fill: "At least 192px, for the name.",
        },
        default: "auto",
      },
      wrap: { values: { normal: "Breaks between words.", anywhere: "Also breaks inside a long word or URL." } },
      weight: { values: { medium: "Medium weight, for the name that identifies the row." } },
    },
  },
  TableSkeletonRows: {
    does: "Placeholder rows for a table that is loading.",
    props: {
      rows: { type: "number", default: "5", does: "How many to draw. Use the number you expect." },
      cells: { required: true, type: "{ node: ReactNode; column?: ColumnStyle }[]", does: "One per column: a `Skeleton` in a wrapper that sizes it, and the look of the real cell." },
    },
  },
  TableTreeCell: {
    does: "The first cell of a row in a tree. It takes the props of `TableCell` too.",
    props: {
      expanded: { type: "boolean", does: "Makes this a parent row with a toggle. Leave it out for a row with no children." },
      onExpandedChange: { type: "(expanded: boolean) => void", does: "Runs when someone presses the toggle. Show or remove the child rows here." },
      branch: { values: { middle: "A child row with more after it.", last: "The last child, where the line ends." } },
    },
  },
  "columnHeadProps()": {
    does: "Takes the look of a column and returns it without `wrap`, to spread on a `TableHead` you write yourself.",
  },
} satisfies ApiDoc<Parts>;
