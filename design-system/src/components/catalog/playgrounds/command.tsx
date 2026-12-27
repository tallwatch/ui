"use client";

import { Bell, Pause, Plus } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@tallwatch/ui/primitives/command";
import { Kbd } from "@tallwatch/ui/primitives/kbd";
import { toast } from "sonner";
import { Playground } from "../playground";

const CONTROLS = {
  CommandShortcut: [true, false],
  CommandFooter: [true, false],
  disabled: [false, true],
} as const;

const ACTIONS = [
  { label: "New monitor", icon: Plus, iconName: "Plus", shortcut: "N" },
  { label: "Pause all monitors", icon: Pause, iconName: "Pause", shortcut: "P" },
  { label: "Send test alert", icon: Bell, iconName: "Bell", shortcut: "T" },
];
// The item the disabled switch turns off.
const PAUSE = 1;

type Values = { CommandShortcut: boolean; CommandFooter: boolean; disabled: boolean };

function code(_: string, { CommandShortcut: shortcuts, CommandFooter: footer, disabled }: Values) {
  const parts = [
    ...["Command", "CommandEmpty"],
    footer && "CommandFooter",
    ...["CommandGroup", "CommandInput", "CommandItem", "CommandList"],
    shortcuts && "CommandShortcut",
  ];
  const items = ACTIONS.map(({ label, iconName, shortcut }, index) => {
    const end = `
        <CommandShortcut>
          <Kbd>${shortcut}</Kbd>
        </CommandShortcut>`;
    return `      <CommandItem${disabled && index === PAUSE ? " disabled" : ""}>
        <Icon icon={${iconName}} />
        ${label}${shortcuts ? end : ""}
      </CommandItem>`;
  });
  return `import { Bell, Pause, Plus } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  ${parts.filter(Boolean).join(",\n  ")},
} from "@tallwatch/ui/primitives/command";
${shortcuts ? 'import { Kbd } from "@tallwatch/ui/primitives/kbd";\n' : ""}
<Command label="Search actions">
  <CommandInput placeholder="Search actions" />
  <CommandList>
    <CommandEmpty>No actions match.</CommandEmpty>
    <CommandGroup heading="Actions">
${items.join("\n")}
    </CommandGroup>
  </CommandList>${footer ? "\n  <CommandFooter />" : ""}
</Command>`;
}

export default function CommandPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ CommandShortcut: shortcuts, CommandFooter: footer, disabled }) => (
        <div className="w-full max-w-md">
          <Command label="Search actions">
            <CommandInput placeholder="Search actions" />
            <CommandList>
              <CommandEmpty>No actions match.</CommandEmpty>
              <CommandGroup heading="Actions">
                {ACTIONS.map(({ label, icon, shortcut }, index) => (
                  <CommandItem
                    key={label}
                    value={label}
                    disabled={disabled && index === PAUSE}
                    onSelect={() => toast(label)}
                  >
                    <Icon icon={icon} />
                    {label}
                    {shortcuts ? (
                      <CommandShortcut>
                        <Kbd>{shortcut}</Kbd>
                      </CommandShortcut>
                    ) : null}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
            {footer ? <CommandFooter /> : null}
          </Command>
        </div>
      )}
    </Playground>
  );
}
