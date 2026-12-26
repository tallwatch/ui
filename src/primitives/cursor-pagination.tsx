"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";

function cursorPageLabel({
  page,
  count,
  pageSize,
  noun,
  total,
}: {
  page: number;
  count: number;
  pageSize: number;
  noun: string;
  total?: number;
}): string {
  if (count <= 0) return `No ${noun}`;
  const start = (page - 1) * pageSize + 1;
  const end = start + count - 1;
  return total === undefined
    ? `Showing ${start}–${end} ${noun}`
    : `Showing ${start}–${end} of ${total}`;
}

export function CursorPagination({
  page,
  hasPrev,
  hasNext,
  isFetching,
  onPrev,
  onNext,
  count,
  pageSize,
  noun,
  total,
  pageSizeOptions,
  onPageSizeChange,
}: {
  page: number;
  hasPrev: boolean;
  hasNext: boolean;
  isFetching: boolean;
  onPrev: () => void;
  onNext: () => void;
  count: number;
  pageSize: number;
  noun: string;
  total?: number;
  pageSizeOptions?: readonly number[];
  onPageSizeChange?: (pageSize: number) => void;
}) {
  if (!hasPrev && !hasNext && !count) return null;

  return (
    <div
      data-slot="cursor-pagination"
      className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between in-data-[slot=panel]:py-1 in-data-[slot=panel]:ps-4 in-data-[slot=panel]:pe-1"
    >
      <p className="min-w-0 text-sm text-muted-foreground text-pretty">
        {cursorPageLabel({ page, count, pageSize, noun, total })}
      </p>
      <div className="flex items-center gap-2 sm:justify-end">
        {pageSizeOptions && onPageSizeChange ? (
          <Select
            value={String(pageSize)}
            onValueChange={(value) => {
              if (value) onPageSizeChange(Number(value));
            }}
          >
            <SelectTrigger size="sm" aria-label="Rows per page">
              <SelectValue>{`${pageSize} per page`}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size} per page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : null}
        <nav aria-label="Pagination" className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label="Previous page"
            disabled={!hasPrev || isFetching}
            focusableWhenDisabled
            onClick={onPrev}
          >
            <Icon icon={ChevronLeftIcon} data-icon="inline-start" aria-hidden />
            <span className="hidden sm:inline">Previous</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label="Next page"
            disabled={!hasNext || isFetching}
            focusableWhenDisabled
            onClick={onNext}
          >
            <span className="hidden sm:inline">Next</span>
            <Icon icon={ChevronRightIcon} data-icon="inline-end" aria-hidden />
          </Button>
        </nav>
      </div>
    </div>
  );
}
