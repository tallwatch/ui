"use client";

import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf } from "./fixtures";

const SHAPES = keysOf<NonNullable<ComponentProps<typeof Skeleton>["shape"]>>({ rounded: true, card: true, flat: true });

const FIGURE_CODE = `<span className="text-xs text-muted-foreground">Uptime</span>
<div className="h-7 w-24"><Skeleton /></div>`;

const ROW_CODE = `<div className="flex h-11 items-center gap-3">
  <div className="size-6"><Skeleton /></div>
  <div className="h-4 w-48"><Skeleton /></div>
  <div className="ms-auto h-5 w-16"><Skeleton /></div>
</div>`;

export default function SkeletonSpecimen() {
  return (
    <>
      <Playground
        controls={{ shape: SHAPES }}
        defaults={{ shape: "rounded" }}
        code={(props) => `import { Skeleton } from "@tallwatch/ui/primitives/skeleton";

<div className="h-20 w-32"><Skeleton${props} /></div>`}
      >
        {(props) => (
          <div className="h-20 w-32">
            <Skeleton {...props} />
          </div>
        )}
      </Playground>
      <SpecimenSection title="A figure with its label" note="The label is known before the data, so it is never a skeleton." code={FIGURE_CODE}>
        <div className="flex flex-col gap-2">
          <span className="text-xs text-muted-foreground">Uptime</span>
          <div className="h-7 w-24"><Skeleton /></div>
        </div>
      </SpecimenSection>
      <SpecimenSection title="A list row" note="One shape for each part of the row: the icon, the name and the state." code={ROW_CODE}>
        <div className="flex h-11 w-full max-w-md items-center gap-3">
          <div className="size-6 shrink-0"><Skeleton /></div>
          <div className="h-4 w-48"><Skeleton /></div>
          <div className="ms-auto h-5 w-16"><Skeleton /></div>
        </div>
      </SpecimenSection>
    </>
  );
}
