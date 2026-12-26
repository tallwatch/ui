"use client";

import { ChevronDown, Plus, Settings } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@tallwatch/ui/primitives/dropdown-menu";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, LONG_NAME } from "./fixtures";

type Variant = NonNullable<ComponentProps<typeof Button>["variant"]>;
type Size = NonNullable<ComponentProps<typeof Button>["size"]>;

const VARIANTS = keysOf<Variant>({
  default: true,
  outline: true,
  secondary: true,
  ghost: true,
  dashed: true,
  destructive: true,
  link: true,
  crumb: true,
});
const SIZES = keysOf<Exclude<Size, `icon${string}` | "inline">>({ default: true, xs: true, sm: true, lg: true });
const ICON_SIZES = keysOf<Extract<Size, `icon${string}`>>({
  "icon-xs": true,
  "icon-sm": true,
  icon: true,
  "icon-lg": true,
});

const ICONS_CODE = `<Button>
  <Icon icon={Plus} data-icon="inline-start" />
  New monitor
</Button>
<DropdownMenuTrigger render={<Button variant="dashed" size="sm" />}>
  <Icon icon={Plus} data-icon="inline-start" />
  Status
  <Icon icon={ChevronDown} data-icon="inline-end" />
</DropdownMenuTrigger>`;

const ICON_ONLY_CODE = `<Button variant="outline" size="icon-xs" aria-label="Settings"><Icon icon={Settings} /></Button>
<Button variant="outline" size="icon-sm" aria-label="Settings"><Icon icon={Settings} /></Button>
<Button variant="outline" size="icon" aria-label="Settings"><Icon icon={Settings} /></Button>
<Button variant="outline" size="icon-lg" aria-label="Settings"><Icon icon={Settings} /></Button>`;

const WIDTH_CODE = `<Button width="full">Continue with email</Button>
<Button width="responsive">Create key</Button>
<Button variant="outline" width="full">
  <span className="truncate">{monitor.name}</span>
</Button>`;

const INLINE_CODE = `<p>
  No checks in this range.{" "}
  <Button variant="link" size="inline" onClick={clearFilters}>Clear filters</Button>
</p>`;

const LINK_CODE = `<Button variant="outline" nativeButton={false} render={<Link href="/monitors" />}>
  All monitors
</Button>`;

const PILL_CODE = `<Button variant="outline" size="sm" shape="pill">Is anything down right now?</Button>`;

export default function ButtonSpecimen() {
  return (
    <>
      <Playground
        controls={{ variant: VARIANTS, size: SIZES, disabled: [false, true] }}
        code={(props) => `import { Button } from "@tallwatch/ui/primitives/button";

<Button${props} onClick={runCheck}>Run check</Button>`}
      >
        {(props) => <Button {...props}>Run check</Button>}
      </Playground>
      <SpecimenSection
        title="With icons"
        note="Say which side the icon is on, so the padding there tightens. A button that opens a menu stays highlighted while the menu is open."
        code={ICONS_CODE}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button>
            <Icon icon={Plus} data-icon="inline-start" />
            New monitor
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="dashed" size="sm" />}>
              <Icon icon={Plus} data-icon="inline-start" />
              Status
              <Icon icon={ChevronDown} data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>Up</DropdownMenuItem>
              <DropdownMenuItem>Down</DropdownMenuItem>
              <DropdownMenuItem>Pending</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Icon only" note="Each icon size is as tall as the text size of the same name." code={ICON_ONLY_CODE}>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {ICON_SIZES.map((size) => (
            <Button key={size} variant="outline" size={size} aria-label={`Settings, ${size}`}>
              <Icon icon={Settings} />
            </Button>
          ))}
        </div>
      </SpecimenSection>
      <SpecimenSection
        title="Width"
        note="Responsive fills the row on a phone and fits its label on wider screens. Labels never wrap, so cut long names short."
        code={WIDTH_CODE}
      >
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Button width="full">Continue with email</Button>
          <div>
            <Button width="responsive">Create key</Button>
          </div>
          <Button variant="outline" width="full">
            <span className="truncate">{LONG_NAME}</span>
          </Button>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Inside a sentence" note="The inline size takes the text size around it." code={INLINE_CODE}>
        <p className="text-sm text-muted-foreground">
          No checks in this range.{" "}
          <Button variant="link" size="inline">
            Clear filters
          </Button>
        </p>
      </SpecimenSection>
      <SpecimenSection title="As a link" note="Pass the link to render, so people can open it in a new tab." code={LINK_CODE}>
        <Button variant="outline" nativeButton={false} render={<a href="#as-a-link" />}>
          All monitors
        </Button>
      </SpecimenSection>
      <SpecimenSection title="Pill" note="Only for suggested questions above a prompt." code={PILL_CODE}>
        <Button variant="outline" size="sm" shape="pill">
          Is anything down right now?
        </Button>
      </SpecimenSection>
    </>
  );
}
