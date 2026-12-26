"use client";

import { ArrowDown, ArrowUp, CornerDownLeft } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@tallwatch/ui/primitives/tooltip";
import { SpecimenSection } from "../specimen-layout";

const KEYS_CODE = `import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";

<KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
<KbdGroup>
  <Kbd aria-label="Up"><Icon icon={ArrowUp} size="xs" /></Kbd>
  <Kbd aria-label="Down"><Icon icon={ArrowDown} size="xs" /></Kbd>
  <span>to move</span>
</KbdGroup>
<KbdGroup>
  <Kbd aria-label="Enter"><Icon icon={CornerDownLeft} size="xs" /></Kbd>
  <span>to select</span>
</KbdGroup>`;

const TOOLTIP_CODE = `<Tooltip>
  <TooltipTrigger render={<Button variant="outline" />}>Search</TooltipTrigger>
  <TooltipContent>
    Search monitors
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
  </TooltipContent>
</Tooltip>`;

export default function KbdSpecimen() {
  return (
    <>
      <SpecimenSection title="Keys and shortcuts" note="A group can end with a few words on what the keys do." code={KEYS_CODE}>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
          <KbdGroup>
            <Kbd aria-label="Up">
              <Icon icon={ArrowUp} size="xs" />
            </Kbd>
            <Kbd aria-label="Down">
              <Icon icon={ArrowDown} size="xs" />
            </Kbd>
            <span>to move</span>
          </KbdGroup>
          <KbdGroup>
            <Kbd aria-label="Enter">
              <Icon icon={CornerDownLeft} size="xs" />
            </Kbd>
            <span>to select</span>
          </KbdGroup>
        </div>
      </SpecimenSection>
      <SpecimenSection title="In a tooltip" note="Point at the button. The keycaps change color to suit the dark tooltip." code={TOOLTIP_CODE}>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>Search</TooltipTrigger>
          <TooltipContent>
            Search monitors
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </TooltipContent>
        </Tooltip>
      </SpecimenSection>
    </>
  );
}
