"use client";

import { Calendar } from "@tallwatch/ui/primitives/calendar";
import { type ComponentProps, useState } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  variant: keysOf<NonNullable<ComponentProps<typeof Calendar>["variant"]>>({ default: true, framed: true }),
  showOutsideDays: [true, false],
  fixedWeeks: [true, false],
} as const;

const TODAY = new Date(2026, 11, 9);

export default function CalendarPlayground() {
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 11, 15));
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { variant, showOutsideDays, fixedWeeks }) => `import { Calendar } from "@tallwatch/ui/primitives/calendar";

<Calendar${variant === "default" ? "" : `\n  variant="${variant}"`}
  mode="single"
  selected={day}
  onSelect={setDay}${showOutsideDays ? "" : "\n  showOutsideDays={false}"}${fixedWeeks ? "" : "\n  fixedWeeks={false}"}
/>`}
    >
      {(props) => (
        <Calendar {...props} mode="single" today={TODAY} selected={day} defaultMonth={day} onSelect={setDay} />
      )}
    </Playground>
  );
}
