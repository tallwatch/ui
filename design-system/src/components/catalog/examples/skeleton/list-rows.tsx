"use client";

import { Skeleton } from "@tallwatch/ui/primitives/skeleton";

const NAME_WIDTHS = ["w-32", "w-44", "w-36"];

export default function LoadingRows() {
  return (
    <div className="w-full max-w-md divide-y divide-border" aria-busy>
      {NAME_WIDTHS.map((width) => (
        <div key={width} className="flex h-12 items-center gap-3">
          <div className="size-6 shrink-0">
            <Skeleton />
          </div>
          <div className={`h-4 ${width}`}>
            <Skeleton />
          </div>
          <div className="ms-auto h-5 w-12">
            <Skeleton />
          </div>
        </div>
      ))}
    </div>
  );
}
