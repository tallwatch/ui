"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
} from "@tallwatch/ui/primitives/combobox";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { useState } from "react";

const MONITORS = [
  "Storefront",
  "Checkout API",
  "Product search",
  "Order queue worker",
  "Image CDN",
];

export default function PolicyMonitors() {
  const [picked, setPicked] = useState(["Storefront", "Checkout API"]);

  return (
    <div className="w-full max-w-md">
      <Field>
        <FieldLabel htmlFor="policy-monitors">Monitors</FieldLabel>
        <Combobox
          multiple
          autoHighlight
          items={MONITORS}
          value={picked}
          onValueChange={(next, details) => {
            // Esc on a closed list would empty the field.
            if (details.reason === "escape-key") details.allowPropagation();
            else setPicked(next);
          }}
        >
          <ComboboxChips>
            <ComboboxValue>
              {picked.map((name) => (
                <ComboboxChip key={name}>
                  <span className="truncate">{name}</span>
                </ComboboxChip>
              ))}
            </ComboboxValue>
            <ComboboxChipsInput
              id="policy-monitors"
              placeholder="Add monitors"
            />
          </ComboboxChips>
          <ComboboxContent>
            <ComboboxEmpty>No monitors match.</ComboboxEmpty>
            <ComboboxList>
              {(name: string) => (
                <ComboboxItem key={name} value={name}>
                  {name}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  );
}
