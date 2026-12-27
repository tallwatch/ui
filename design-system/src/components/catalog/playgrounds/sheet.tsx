"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@tallwatch/ui/primitives/sheet";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type ContentProps = ComponentProps<typeof SheetContent>;

const CONTROLS = {
  variant: keysOf<NonNullable<ContentProps["variant"]>>({ default: true, detail: true, wide: true }),
  side: keysOf<NonNullable<ContentProps["side"]>>({ right: true, left: true }),
} as const;

const code = (props: string) => `import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@tallwatch/ui/primitives/sheet";

<Sheet>
  <SheetTrigger render={<Button variant="outline" />}>
    Open check
  </SheetTrigger>
  <SheetContent${props}>
    <SheetHeader>
      <SheetTitle>Check from Frankfurt</SheetTitle>
      <SheetDescription>Storefront, 13:58:04</SheetDescription>
    </SheetHeader>
    {body}
  </SheetContent>
</Sheet>`;

export default function SheetPlayground() {
  return (
    <Playground controls={CONTROLS} defaults={{ side: "right" }} code={code}>
      {(props) => (
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Open check</SheetTrigger>
          <SheetContent {...props}>
            <SheetHeader>
              <SheetTitle>Check from Frankfurt</SheetTitle>
              <SheetDescription>Storefront, 13:58:04</SheetDescription>
            </SheetHeader>
            <p className={props.variant === "wide" ? "px-4 sm:px-6" : "px-4"}>Answered 200 in 182 ms.</p>
          </SheetContent>
        </Sheet>
      )}
    </Playground>
  );
}
