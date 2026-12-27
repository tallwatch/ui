"use client";

import { Calendar as CalendarIcon } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Calendar } from "@tallwatch/ui/primitives/calendar";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";
import { useState } from "react";

const DATE = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

function DateField({
  id,
  label,
  value,
  onChange,
  min,
}: {
  id: string;
  label: string;
  value: Date;
  onChange: (day: Date) => void;
  min?: Date;
}) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Popover>
        <PopoverTrigger
          id={id}
          aria-describedby={`${id}-value`}
          render={<Button variant="outline" width="full" />}
        >
          <span
            id={`${id}-value`}
            className="flex-1 truncate text-left font-normal"
          >
            {DATE.format(value)}
          </span>
          <Icon icon={CalendarIcon} data-icon="inline-end" />
        </PopoverTrigger>
        <PopoverContent
          align="start"
          variant="flush"
          size="fit"
          aria-label={label}
        >
          <Calendar
            mode="single"
            required
            autoFocus
            selected={value}
            defaultMonth={value}
            onSelect={onChange}
            disabled={min ? { before: min } : undefined}
          />
        </PopoverContent>
      </Popover>
    </Field>
  );
}

export default function MaintenanceWindow() {
  const [start, setStart] = useState(new Date(2026, 11, 15));
  const [end, setEnd] = useState(new Date(2026, 11, 17));

  return (
    <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
      <DateField
        id="window-start"
        label="Starts"
        value={start}
        onChange={(day) => {
          setStart(day);
          if (end < day) setEnd(day);
        }}
      />
      <DateField
        id="window-end"
        label="Ends"
        value={end}
        onChange={setEnd}
        min={start}
      />
    </div>
  );
}
