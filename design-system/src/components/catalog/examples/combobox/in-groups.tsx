"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@tallwatch/ui/primitives/combobox";

const GROUPS = [
  { label: "People", items: ["Alex Morgan", "Priya Nair", "Jonas Weber"] },
  { label: "Schedules", items: ["Primary on-call", "Backup on-call"] },
];

export default function WhoToNotify() {
  return (
    <div className="w-full max-w-xs">
      <Combobox autoHighlight items={GROUPS} defaultValue="Priya Nair">
        <ComboboxTrigger aria-label="Who to notify">
          <span className="truncate">
            <ComboboxValue />
          </span>
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder="Search people and schedules" />
          <ComboboxEmpty>Nobody matches.</ComboboxEmpty>
          <ComboboxList>
            {({ label, items }: (typeof GROUPS)[number]) => (
              <ComboboxGroup key={label} items={items}>
                <ComboboxLabel>{label}</ComboboxLabel>
                {items.map((name) => (
                  <ComboboxItem key={name} value={name}>
                    {name}
                  </ComboboxItem>
                ))}
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
