"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@tallwatch/ui/primitives/accordion";

const REGIONS = [
  { name: "Frankfurt", state: "down", detail: "Timed out after 15 seconds." },
  { name: "Singapore", state: "down", detail: "Refused on port 443." },
  { name: "Ashburn", state: "up" },
];

export default function RegionResults() {
  return (
    <div className="w-full max-w-xl">
      <Accordion multiple defaultValue={["Frankfurt", "Singapore"]}>
        {REGIONS.map(({ name, state, detail }) => (
          <AccordionItem key={name} value={name} disabled={!detail}>
            <AccordionTrigger>
              {name} reported {state}
            </AccordionTrigger>
            <AccordionContent>{detail}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
