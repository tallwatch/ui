"use client";

import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { type ReactNode, useState } from "react";
import { SpecimenCode } from "./specimen-layout";

type Value = string | boolean;
type Controls = Record<string, readonly Value[]>;
type Values<C extends Controls> = { [K in keyof C]: C[K][number] };

// The props as they are typed in JSX, leaving out defaults.
const jsxProps = (values: Record<string, Value>, defaults: Record<string, Value>) =>
  Object.entries(values)
    .filter(([name, value]) => value !== (defaults[name] ?? (value === false ? false : "default")))
    .map(([name, value]) => (value === true ? ` ${name}` : ` ${name}="${value}"`))
    .join("");

// One live example with a control per prop. A control lists its values, the
// starting one first; [false, true] is a switch. The code leaves out false,
// "default" and whatever defaults names.
export function Playground<const C extends Controls>({
  controls,
  defaults = {},
  code,
  children,
}: {
  controls: C;
  defaults?: Partial<Values<C>>;
  code: (props: string, values: Values<C>) => string;
  children: (values: Values<C>) => ReactNode;
}) {
  const [values, setValues] = useState(
    () => Object.fromEntries(Object.entries(controls).map(([name, options]) => [name, options[0]])) as Values<C>,
  );

  return (
    <section aria-label="Try it">
      <Panel>
        <PanelContent padding="none">
          <div className="flex min-h-52 w-full items-center justify-center bg-background px-6 py-10">
            {children(values)}
          </div>
        </PanelContent>
        <PanelContent padding="none">
          <div className="divide-y divide-border">
            {Object.entries(controls).map(([name, options]) => (
              <div key={name} className="flex min-h-12 items-center justify-between gap-4 px-4 py-2">
                <span className="text-sm">{name}</span>
                <Control
                  name={name}
                  options={options}
                  value={values[name] as Value}
                  onChange={(value) => setValues((current) => ({ ...current, [name]: value }))}
                />
              </div>
            ))}
          </div>
        </PanelContent>
        <SpecimenCode code={code(jsxProps(values, defaults as Record<string, Value>), values)} />
      </Panel>
    </section>
  );
}

function Control({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: readonly Value[];
  value: Value;
  onChange: (value: Value) => void;
}) {
  if (typeof value === "boolean") {
    return <Switch aria-label={name} checked={value} onCheckedChange={onChange} />;
  }
  const items = options.map((option) => ({ value: String(option), label: String(option) }));
  if (items.length <= 3) {
    return <SegmentedControl size="sm" aria-label={name} value={value} onValueChange={onChange} options={items} />;
  }
  return (
    <Select items={items} value={value} onValueChange={(next) => next && onChange(next)}>
      <SelectTrigger size="sm" aria-label={name}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
