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

export default function MaintenanceDay() {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState<Date>();

  return (
    <div className="w-full max-w-64">
      <Field>
        <FieldLabel htmlFor="maintenance-day">Maintenance day</FieldLabel>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            id="maintenance-day"
            aria-describedby="maintenance-day-value"
            render={<Button variant="outline" width="full" />}
          >
            <span
              id="maintenance-day-value"
              className="flex-1 truncate text-left font-normal"
            >
              {day ? DATE.format(day) : "Pick a day"}
            </span>
            <Icon icon={CalendarIcon} data-icon="inline-end" />
          </PopoverTrigger>
          <PopoverContent
            align="start"
            variant="flush"
            size="fit"
            aria-label="Maintenance day"
          >
            <Calendar
              mode="single"
              required
              autoFocus
              selected={day}
              defaultMonth={day}
              onSelect={(next) => {
                setDay(next);
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </Field>
    </div>
  );
}
