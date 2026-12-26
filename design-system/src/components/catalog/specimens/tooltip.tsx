"use client";

import { Copy, PanelLeft, Settings } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@tallwatch/ui/primitives/tooltip";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { LONG_NAME } from "./fixtures";

const TOOLBAR = [
  { icon: PanelLeft, label: "Toggle sidebar", keys: ["Ctrl", "B"] },
  { icon: Copy, label: "Copy URL", keys: [] },
  { icon: Settings, label: "Monitor settings", keys: [] },
];

const SHORTCUT_CODE = `<Tooltip>
  <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Toggle sidebar" />}>
    <Icon icon={PanelLeft} />
  </TooltipTrigger>
  <TooltipContent>
    Toggle sidebar
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>B</Kbd></KbdGroup>
  </TooltipContent>
</Tooltip>`;

const LONG_CODE = `<Tooltip>
  <TooltipTrigger render={<Button variant="outline" width="full" />}>
    <span className="truncate">{monitor.name}</span>
  </TooltipTrigger>
  <TooltipContent>{monitor.name}</TooltipContent>
</Tooltip>`;

export default function TooltipSpecimen() {
  return (
    <>
      <Playground
        controls={{ side: ["top", "right", "bottom", "left"], align: ["center", "start", "end"] }}
        defaults={{ side: "top", align: "center" }}
        code={(props) => `import { Tooltip, TooltipContent, TooltipTrigger } from "@tallwatch/ui/primitives/tooltip";

<Tooltip>
  <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Copy URL" />}>
    <Icon icon={Copy} />
  </TooltipTrigger>
  <TooltipContent${props}>Copy URL</TooltipContent>
</Tooltip>`}
      >
        {(props) => (
          <Tooltip open>
            <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Copy URL" />}>
              <Icon icon={Copy} />
            </TooltipTrigger>
            <TooltipContent {...props}>Copy URL</TooltipContent>
          </Tooltip>
        )}
      </Playground>
      <SpecimenSection title="Icon buttons" note="Move along the row. The button still needs its own accessible name." code={SHORTCUT_CODE}>
        <div className="flex gap-1">
          {TOOLBAR.map(({ icon, label, keys }) => (
            <Tooltip key={label}>
              <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={label} />}>
                <Icon icon={icon} />
              </TooltipTrigger>
              <TooltipContent>
                {label}
                {keys.length > 0 ? (
                  <KbdGroup>
                    {keys.map((key) => (
                      <Kbd key={key}>{key}</Kbd>
                    ))}
                  </KbdGroup>
                ) : null}
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </SpecimenSection>
      <SpecimenSection title="Text cut short" note="Shows the whole name, on several lines when it is long." code={LONG_CODE}>
        <div className="w-full max-w-64">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" width="full" />}>
              <span className="truncate">{LONG_NAME}</span>
            </TooltipTrigger>
            <TooltipContent>{LONG_NAME}</TooltipContent>
          </Tooltip>
        </div>
      </SpecimenSection>
    </>
  );
}
