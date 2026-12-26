"use client";

import { Database, Globe, HeartPulse, Settings } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@tallwatch/ui/primitives/select";
import { type ComponentProps, useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, REGION_OPTIONS } from "./fixtures";

type TriggerProps = ComponentProps<typeof SelectTrigger>;

const VARIANTS = keysOf<NonNullable<TriggerProps["variant"]>>({ outline: true, secondary: true });
const SIZES = keysOf<NonNullable<TriggerProps["size"]>>({ default: true, sm: true });
const WIDTHS = keysOf<NonNullable<TriggerProps["width"]>>({ auto: true, full: true });
const INTERVALS = [
  { value: "10", label: "Every 10 seconds (Pro)", locked: true },
  { value: "30", label: "Every 30 seconds" },
  { value: "60", label: "Every minute" },
  { value: "300", label: "Every 5 minutes" },
];
const TYPES = [
  { value: "http", label: "Website", icon: Globe },
  { value: "heartbeat", label: "Cron job or heartbeat", icon: HeartPulse },
  { value: "tcp", label: "Port", icon: Database },
  { value: "dns", label: "DNS record", icon: Settings },
];

const FIELD_CODE = `<Field>
  <FieldLabel htmlFor="interval">Check interval</FieldLabel>
  <Select items={intervals} value={interval} onValueChange={setInterval}>
    <SelectTrigger id="interval" width="full">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {intervals.map((option) => (
        <SelectItem key={option.value} value={option.value} disabled={option.locked}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</Field>`;

const ICONS_CODE = `<SelectContent>
  {types.map((type) => (
    <SelectItem key={type.value} value={type.value}>
      <Icon icon={type.icon} />
      {type.label}
    </SelectItem>
  ))}
</SelectContent>`;

const EMPTY_CODE = `<SelectTrigger aria-label="Check interval">
  <SelectValue placeholder="Select interval" />
</SelectTrigger>

<Select items={[]} disabled>
  <SelectTrigger aria-label="Alert channel">
    <SelectValue placeholder="No channels yet" />
  </SelectTrigger>
</Select>`;

export default function SelectSpecimen() {
  const [region, setRegion] = useState<string | null>("fra1");
  return (
    <>
      <Playground
        controls={{ variant: VARIANTS, size: SIZES, width: WIDTHS, "aria-invalid": [false, true], disabled: [false, true] }}
        defaults={{ variant: "outline", width: "auto" }}
        code={(props) => `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@tallwatch/ui/primitives/select";

<Select items={regions} value={region} onValueChange={setRegion}>
  <SelectTrigger${props} aria-label="Region">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {regions.map((region) => (
      <SelectItem key={region.value} value={region.value}>{region.label}</SelectItem>
    ))}
  </SelectContent>
</Select>`}
      >
        {(props) => (
          <div className="flex w-full max-w-xs justify-center">
            <Select items={REGION_OPTIONS} value={region} onValueChange={setRegion}>
              <SelectTrigger {...props} aria-label="Region">
                <SelectValue />
              </SelectTrigger>
              <Options options={REGION_OPTIONS} />
            </Select>
          </div>
        )}
      </Playground>
      <SpecimenSection title="In a field" note="Pass the options to items, and the trigger shows the label of the one picked. An option the plan does not include is off and names the plan." code={FIELD_CODE}>
        <div className="w-full max-w-xs">
          <Field>
            <FieldLabel htmlFor="sel-interval">Check interval</FieldLabel>
            <Select items={INTERVALS} defaultValue="60">
              <SelectTrigger id="sel-interval" width="full">
                <SelectValue />
              </SelectTrigger>
              <Options options={INTERVALS} />
            </Select>
          </Field>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Icons" note="The icons stay in the list. The trigger shows the label alone." code={ICONS_CODE}>
        <div className="w-full max-w-xs">
          <Select items={TYPES} defaultValue="http">
            <SelectTrigger width="full" aria-label="Monitor type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  <Icon icon={type.icon} />
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Nothing picked" note="Ask for a choice in the placeholder. When there is nothing to choose, say that instead and disable it." code={EMPTY_CODE}>
        <div className="flex w-full max-w-xs flex-col gap-3">
          <Select items={INTERVALS}>
            <SelectTrigger width="full" aria-label="Check interval">
              <SelectValue placeholder="Select interval" />
            </SelectTrigger>
            <Options options={INTERVALS} />
          </Select>
          <Select items={[]} disabled>
            <SelectTrigger width="full" aria-label="Alert channel">
              <SelectValue placeholder="No channels yet" />
            </SelectTrigger>
          </Select>
        </div>
      </SpecimenSection>
    </>
  );
}

function Options({ options }: { options: readonly { value: string; label: string; locked?: boolean }[] }) {
  return (
    <SelectContent>
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value} disabled={option.locked}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  );
}
