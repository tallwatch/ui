"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import type { ComponentProps } from "react";
import { keysOf, LONG_NAME, MONITORS } from "../fixtures";
import { Playground } from "../playground";

type ContentProps = ComponentProps<typeof DropdownMenuContent>;

const CONTROLS = {
  size: keysOf<NonNullable<ContentProps["size"]>>({ default: true, lg: true }),
  align: keysOf<NonNullable<ContentProps["align"]>>({ start: true, center: true, end: true }),
  side: ["bottom", "top", "right", "left"],
  capHeight: [false, true],
} as const;

const NAMES = [...MONITORS, "Gift cards", "Returns portal", "Shipping rates", "Mail relay", "Partner API", LONG_NAME];

const code = (props: string) => `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";

<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="outline" />}>
    Add a monitor
  </DropdownMenuTrigger>
  <DropdownMenuContent${props}>
    {monitors.map((name) => (
      <DropdownMenuItem key={name} onClick={() => add(name)}>
        {name}
      </DropdownMenuItem>
    ))}
  </DropdownMenuContent>
</DropdownMenu>`;

export default function DropdownMenuPlayground() {
  return (
    <Playground controls={CONTROLS} defaults={{ align: "start", side: "bottom" }} code={code}>
      {(props) => (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            Add a monitor
            <Icon icon={ChevronDown} data-icon="inline-end" />
          </DropdownMenuTrigger>
          <DropdownMenuContent {...props}>
            {NAMES.map((name) => (
              <DropdownMenuItem key={name}>{name}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </Playground>
  );
}
