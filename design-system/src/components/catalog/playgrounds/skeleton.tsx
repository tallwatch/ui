"use client";

import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  shape: keysOf<NonNullable<ComponentProps<typeof Skeleton>["shape"]>>({ rounded: true, card: true, flat: true }),
  // The size of the element around it, for a line of text, a button and a panel.
  wrapper: ["h-4 w-32", "h-9 w-28", "h-24 w-48"],
} as const;

export default function SkeletonPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { shape, wrapper }) => `import { Skeleton } from "@tallwatch/ui/primitives/skeleton";

<div className="${wrapper}" aria-busy>
  <Skeleton${shape === "rounded" ? "" : ` shape="${shape}"`} />
</div>`}
    >
      {({ shape, wrapper }) => (
        <div className={wrapper} aria-busy>
          <Skeleton shape={shape} />
        </div>
      )}
    </Playground>
  );
}
