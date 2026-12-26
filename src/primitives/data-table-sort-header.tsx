import { ChevronDown, ChevronUp, ChevronsUpDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { cn } from "@tallwatch/ui/lib/cn";

type SortColumn = {
  getCanSort?: () => boolean;
  getIsSorted: () => false | "asc" | "desc";
  getToggleSortingHandler: () => ((e: unknown) => void) | undefined;
};

export function SortHeader({ column, label }: { column: SortColumn; label: string }) {
  if (column.getCanSort && !column.getCanSort()) return <span>{label}</span>;
  const sorted = column.getIsSorted();
  const glyph = sorted === "asc" ? ChevronUp : sorted === "desc" ? ChevronDown : ChevronsUpDown;
  return (
    <button
      type="button"
      onClick={column.getToggleSortingHandler()}
      className={cn(
        "-mx-1.5 inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 font-medium transition-colors duration-120 outline-none hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        sorted && "text-foreground",
      )}
    >
      {label}
      <Icon icon={glyph} size="xs" tone={sorted ? "foreground" : "muted"} />
    </button>
  );
}
