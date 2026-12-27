"use client";

import { Separator } from "@tallwatch/ui/primitives/separator";

export default function LastCheck() {
  return (
    <div className="flex h-5 items-center gap-3 text-sm">
      <span>Frankfurt</span>
      <Separator orientation="vertical" aria-hidden />
      <span className="tabular-nums">182 ms</span>
      <Separator orientation="vertical" aria-hidden />
      <span className="text-muted-foreground">12 seconds ago</span>
    </div>
  );
}
