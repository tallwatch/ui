"use client";

import { Calendar } from "@tallwatch/ui/primitives/calendar";
import { useState } from "react";

// Check history is kept for 30 days.
const TODAY = new Date(2026, 11, 9);
const OLDEST = new Date(2026, 10, 9);

export default function HistoryDay() {
  const [day, setDay] = useState(TODAY);

  return (
    <section aria-label="Day to look at">
      <Calendar
        variant="framed"
        mode="single"
        required
        today={TODAY}
        selected={day}
        onSelect={setDay}
        defaultMonth={TODAY}
        startMonth={OLDEST}
        endMonth={TODAY}
        disabled={{ before: OLDEST, after: TODAY }}
      />
    </section>
  );
}
