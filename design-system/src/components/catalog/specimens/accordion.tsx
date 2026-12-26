"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@tallwatch/ui/primitives/accordion";
import { SpecimenSection } from "../specimen-layout";

const FAQ = [
  {
    q: "What does 2 of 6 regions mean?",
    a: "2 of the 6 regions say the monitor is down. No incident opens until 4 of them agree in the same round of checks.",
  },
  {
    q: "Why didn't I get an alert?",
    a: "The outage ended before the alert delay was over, so no alert went out.",
  },
  {
    q: "Why did a 403 not open an incident?",
    a: "A 403 usually means a firewall blocked the check, so it counts as degraded. It counts as down only when every region is blocked.",
  },
];

const SINGLE_CODE = `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@tallwatch/ui/primitives/accordion";

<Accordion defaultValue={["regions"]}>
  <AccordionItem value="regions">
    <AccordionTrigger>What does 2 of 6 regions mean?</AccordionTrigger>
    <AccordionContent>
      2 of the 6 regions say the monitor is down. No incident opens until
      4 of them agree in the same round of checks.
    </AccordionContent>
  </AccordionItem>
</Accordion>`;

const MULTIPLE_CODE = `<Accordion multiple defaultValue={["fra1"]}>
  <AccordionItem value="fra1">
    <AccordionTrigger>Frankfurt reported down</AccordionTrigger>
    <AccordionContent>Timed out after 15 seconds.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="iad1" disabled>
    <AccordionTrigger>Ashburn reported up</AccordionTrigger>
  </AccordionItem>
</Accordion>`;

export default function AccordionSpecimen() {
  return (
    <>
      <SpecimenSection
        title="One at a time"
        note="Opening a row closes the one before it."
        code={SINGLE_CODE}
      >
        <div className="w-full max-w-xl">
          <Accordion defaultValue={[FAQ[0].q]}>
            {FAQ.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </SpecimenSection>
      <SpecimenSection
        title="Several open"
        note="Each row opens and closes on its own. The last one has nothing to show."
        code={MULTIPLE_CODE}
      >
        <div className="w-full max-w-xl">
          <Accordion multiple defaultValue={["fra1"]}>
            <AccordionItem value="fra1">
              <AccordionTrigger>Frankfurt reported down</AccordionTrigger>
              <AccordionContent>Timed out after 15 seconds.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="sgp1">
              <AccordionTrigger>Singapore reported down</AccordionTrigger>
              <AccordionContent>
                Connection refused on port 443.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="iad1" disabled>
              <AccordionTrigger>Ashburn reported up</AccordionTrigger>
            </AccordionItem>
          </Accordion>
        </div>
      </SpecimenSection>
    </>
  );
}
