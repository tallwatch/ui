"use client";

import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import type { ComponentProps } from "react";
import { toast } from "sonner";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  variant: keysOf<NonNullable<ComponentProps<typeof ButtonGroup>["variant"]>>({ default: true, quiet: true }),
  size: ["default", "sm", "xs"],
  disabled: [false, true],
} as const;

const BUTTON = { default: "outline", quiet: "ghost" } as const;
const ICON_SIZE = { default: "icon", sm: "icon-sm", xs: "icon-xs" } as const;

export default function ButtonGroupPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { variant, size, disabled }) => {
        const off = disabled ? " disabled" : "";
        return `import { ChevronDown } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";

<ButtonGroup${variant === "default" ? "" : ` variant="${variant}"`} aria-label="Storefront actions">
  <Button variant="${BUTTON[variant]}"${size === "default" ? "" : ` size="${size}"`}${off}>
    Run check
  </Button>
  <DropdownMenu>
    <DropdownMenuTrigger
      render={<Button variant="${BUTTON[variant]}" size="${ICON_SIZE[size]}"${off} />}
      aria-label="More actions"
    >
      <Icon icon={ChevronDown} />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem>Pause</DropdownMenuItem>
      <DropdownMenuItem>Send test alert</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</ButtonGroup>`;
      }}
    >
      {({ variant, size, disabled }) => (
        <ButtonGroup variant={variant} aria-label="Storefront actions">
          <Button
            variant={BUTTON[variant]}
            size={size}
            disabled={disabled}
            onClick={() => toast("Check started")}
          >
            Run check
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant={BUTTON[variant]} size={ICON_SIZE[size]} disabled={disabled} />}
              aria-label="More actions"
            >
              <Icon icon={ChevronDown} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => toast("Storefront paused")}>Pause</DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast("Test alert sent")}>Send test alert</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ButtonGroup>
      )}
    </Playground>
  );
}
