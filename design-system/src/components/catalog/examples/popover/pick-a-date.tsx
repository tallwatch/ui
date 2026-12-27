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

export default function MaintenanceDate() {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date(2026, 11, 15));

  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel id="maintenance-label" htmlFor="maintenance-date">
          Maintenance starts
        </FieldLabel>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            id="maintenance-date"
            aria-labelledby="maintenance-label maintenance-date"
            render={<Button variant="outline" width="full" />}
          >
            <span className="flex-1 text-left font-normal">
              {date.toLocaleDateString("en-US", { dateStyle: "long" })}
            </span>
            <Icon icon={CalendarIcon} data-icon="inline-end" />
          </PopoverTrigger>
          <PopoverContent
            variant="flush"
            size="fit"
            align="start"
            aria-label="Pick a date"
          >
            <Calendar
              mode="single"
              required
              defaultMonth={date}
              selected={date}
              onSelect={(next) => {
                setDate(next);
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </Field>
    </div>
  );
}
