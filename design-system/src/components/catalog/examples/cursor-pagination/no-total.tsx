"use client";

import { CursorPagination } from "@tallwatch/ui/primitives/cursor-pagination";
import { useState } from "react";

const PAGE_SIZE = 3;
const ALERTS = [
  "Storefront is down",
  "Storefront is up",
  "Checkout API is slow",
  "Checkout API is back to normal",
  "Image CDN is down",
  "Image CDN is up",
  "Product search is down",
];

// Stands in for your API: one page, and the cursor of the page after it.
function getAlerts(cursor: string | undefined) {
  const from = cursor ? ALERTS.indexOf(cursor) : 0;
  return {
    items: ALERTS.slice(from, from + PAGE_SIZE),
    next: ALERTS[from + PAGE_SIZE],
  };
}

export default function AlertPages() {
  const [cursors, setCursors] = useState<string[]>([]);
  const { items, next } = getAlerts(cursors.at(-1));

  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <ul className="flex min-h-18 flex-col gap-1 text-sm">
        {items.map((alert) => (
          <li key={alert}>{alert}</li>
        ))}
      </ul>
      <CursorPagination
        page={cursors.length + 1}
        count={items.length}
        pageSize={PAGE_SIZE}
        noun="alerts"
        hasPrev={cursors.length > 0}
        hasNext={next !== undefined}
        isFetching={false}
        onPrev={() => setCursors(cursors.slice(0, -1))}
        onNext={() => setCursors([...cursors, next])}
      />
    </div>
  );
}
