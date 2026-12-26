"use client";

import { Calendar as CalendarIcon } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Calendar } from "@tallwatch/ui/primitives/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@tallwatch/ui/primitives/popover";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

// Pinned locale: the server and the browser must format the same text.
const DATE_FMT = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

const FIELD_CODE = `import { Calendar } from "@tallwatch/ui/primitives/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@tallwatch/ui/primitives/popover";

<Popover>
  <PopoverTrigger render={<Button variant="outline" width="full" />}>
    <span className="flex-1 truncate text-left font-normal">{DATE_FMT.format(day)}</span>
    <Icon icon={CalendarIcon} data-icon="inline-end" />
  </PopoverTrigger>
  <PopoverContent align="start" variant="flush" size="fit">
    <Calendar mode="single" selected={day} onSelect={(next) => next && setDay(next)} />
  </PopoverContent>
</Popover>`;

const INLINE_CODE = `<Calendar variant="framed" mode="single" selected={startsOn} onSelect={setStartsOn} disabled={{ before: today }} />`;

export default function CalendarSpecimen() {
  const [today] = useState(() => new Date());
  const [day, setDay] = useState(today);
  const [startsOn, setStartsOn] = useState<Date | undefined>();
  return (
    <>
      <SpecimenSection title="In a date field" note="The dot under a number marks today." code={FIELD_CODE}>
        <div className="w-full max-w-64">
          <Popover>
            <PopoverTrigger render={<Button variant="outline" width="full" />}>
              <span className="flex-1 truncate text-left font-normal">{DATE_FMT.format(day)}</span>
              <Icon icon={CalendarIcon} data-icon="inline-end" />
            </PopoverTrigger>
            <PopoverContent align="start" variant="flush" size="fit">
              <Calendar mode="single" selected={day} onSelect={(next) => next && setDay(next)} />
            </PopoverContent>
          </Popover>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Inline, with past days off" note="The framed style draws its own border, for a calendar that sits on the page." code={INLINE_CODE}>
        <Calendar variant="framed" mode="single" selected={startsOn} onSelect={setStartsOn} disabled={{ before: today }} />
      </SpecimenSection>
    </>
  );
}
