"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type ContentProps = ComponentProps<typeof PopoverContent>;

const CONTROLS = {
  size: keysOf<NonNullable<ContentProps["size"]>>({ default: true, lg: true, fit: true }),
  variant: keysOf<NonNullable<ContentProps["variant"]>>({ default: true, flush: true }),
  side: ["bottom", "top", "right", "left"],
  align: ["center", "start", "end"],
} as const;

const code = (props: string) => `import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";

<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>
    Next check
  </PopoverTrigger>
  <PopoverContent${props}>
    <PopoverHeader>
      <PopoverTitle>In 24 seconds</PopoverTitle>
      <PopoverDescription>From 6 regions at once.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`;

export default function PopoverPlayground() {
  return (
    <Playground controls={CONTROLS} defaults={{ side: "bottom", align: "center" }} code={code}>
      {(props) => (
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Next check</PopoverTrigger>
          <PopoverContent {...props}>
            <PopoverHeader>
              <PopoverTitle>In 24 seconds</PopoverTitle>
              <PopoverDescription>From 6 regions at once.</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      )}
    </Playground>
  );
}
