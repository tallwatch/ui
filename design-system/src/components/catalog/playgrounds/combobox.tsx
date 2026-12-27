"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@tallwatch/ui/primitives/combobox";
import { useState } from "react";
import { MONITORS } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  multiple: [false, true],
  "aria-invalid": [false, true],
  disabled: [false, true],
} as const;

type Values = { multiple: boolean; "aria-invalid": boolean; disabled: boolean };

const ONE = ["Content", "Empty", "Input", "Item", "List", "Trigger", "Value"];
const SEVERAL = ["Chip", "Chips", "ChipsInput", "Content", "Empty", "Item", "List", "Value"];

function code(_: string, { multiple, disabled, "aria-invalid": invalid }: Values) {
  const off = disabled ? "\n  disabled" : "";
  const wrong = invalid ? " aria-invalid" : "";
  const field = multiple
    ? `<ComboboxChips>
    <ComboboxValue>
      {picked.map((name) => (
        <ComboboxChip key={name}>{name}</ComboboxChip>
      ))}
    </ComboboxValue>
    <ComboboxChipsInput${wrong} aria-label="Monitors" />
  </ComboboxChips>`
    : `<ComboboxTrigger${wrong} aria-label="Monitor">
    <ComboboxValue placeholder="Select a monitor" />
  </ComboboxTrigger>`;
  return `import {
  Combobox,
  ${(multiple ? SEVERAL : ONE).map((part) => `Combobox${part}`).join(",\n  ")},
} from "@tallwatch/ui/primitives/combobox";
${multiple ? 'import { useState } from "react";\n' : ""}
const monitors = ["Storefront", "Checkout API", "Image CDN"];
${multiple ? 'const [picked, setPicked] = useState(["Storefront"]);\n' : ""}
<Combobox
  items={monitors}
  autoHighlight${multiple ? "\n  multiple\n  value={picked}\n  onValueChange={setPicked}" : ""}${off}
>
  ${field}
  <ComboboxContent>${multiple ? "" : '\n    <ComboboxInput placeholder="Search monitors" />'}
    <ComboboxEmpty>No monitors match.</ComboboxEmpty>
    <ComboboxList>
      {(name: string) => (
        <ComboboxItem key={name} value={name}>
          {name}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`;
}

const RESULTS = (
  <>
    <ComboboxEmpty>No monitors match.</ComboboxEmpty>
    <ComboboxList>
      {(name: string) => (
        <ComboboxItem key={name} value={name}>
          {name}
        </ComboboxItem>
      )}
    </ComboboxList>
  </>
);

export default function ComboboxPlayground() {
  const [picked, setPicked] = useState<string[]>(["Storefront"]);
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ multiple, disabled, "aria-invalid": invalid }) => (
        <div className="w-full max-w-xs">
          {multiple ? (
            <Combobox
              key="several"
              items={MONITORS}
              autoHighlight
              multiple
              value={picked}
              onValueChange={setPicked}
              disabled={disabled}
            >
              <ComboboxChips>
                <ComboboxValue>
                  {picked.map((name) => (
                    <ComboboxChip key={name}>{name}</ComboboxChip>
                  ))}
                </ComboboxValue>
                <ComboboxChipsInput aria-invalid={invalid} aria-label="Monitors" />
              </ComboboxChips>
              <ComboboxContent>{RESULTS}</ComboboxContent>
            </Combobox>
          ) : (
            <Combobox key="one" items={MONITORS} autoHighlight disabled={disabled}>
              <ComboboxTrigger aria-invalid={invalid} aria-label="Monitor">
                <ComboboxValue placeholder="Select a monitor" />
              </ComboboxTrigger>
              <ComboboxContent>
                <ComboboxInput placeholder="Search monitors" />
                {RESULTS}
              </ComboboxContent>
            </Combobox>
          )}
        </div>
      )}
    </Playground>
  );
}
