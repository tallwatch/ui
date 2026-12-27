"use client";

import { Rocket } from "@tallwatch/ui/icons";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Timeline,
  TimelineItem,
  TimelineList,
} from "@tallwatch/ui/primitives/timeline";
import { useState } from "react";

const SHOWN = 3;
const DEPLOYS = [
  ["Dec 9", "Show store credit at checkout"],
  ["Dec 8", "Retry payments the bank turned down for a temporary reason"],
  ["Dec 5", "Round shipping prices per country"],
  ["Dec 4", "Update the tax rates for 2027"],
  ["Dec 2", "Accept gift cards"],
  ["Nov 28", "Raise the cart limit to 50 items"],
];

export default function DeployHistory() {
  const [all, setAll] = useState(false);

  return (
    <Timeline>
      <TimelineList>
        {DEPLOYS.slice(0, all ? undefined : SHOWN).map(([date, change]) => (
          <TimelineItem
            key={date}
            icon={Rocket}
            time={date}
            title="Checkout API deployed"
          >
            {change}
          </TimelineItem>
        ))}
      </TimelineList>
      <div>
        <Button
          variant="ghost"
          size="sm"
          aria-expanded={all}
          onClick={() => setAll(!all)}
        >
          {all ? "Show fewer" : `Show all ${DEPLOYS.length} deploys`}
        </Button>
      </div>
    </Timeline>
  );
}
