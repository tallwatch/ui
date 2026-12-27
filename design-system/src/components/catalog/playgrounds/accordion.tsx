"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@tallwatch/ui/primitives/accordion";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  variant: keysOf<NonNullable<ComponentProps<typeof Accordion>["variant"]>>({ default: true, plain: true }),
  multiple: [false, true],
  disabled: [false, true],
} as const;

const ROWS = [
  { title: "Request settings", detail: "Method, headers and timeout." },
  { title: "What counts as up", detail: "Status codes and text the page has to contain." },
  { title: "Alert delay", detail: "How long an outage lasts before anyone is told." },
];

const code = (props: string) => `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@tallwatch/ui/primitives/accordion";

<Accordion${props}>
  {rows.map(({ title, detail }) => (
    <AccordionItem key={title} value={title}>
      <AccordionTrigger>{title}</AccordionTrigger>
      <AccordionContent>{detail}</AccordionContent>
    </AccordionItem>
  ))}
</Accordion>`;

export default function AccordionPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <div className="w-full max-w-md">
          <Accordion {...props}>
            {ROWS.map(({ title, detail }) => (
              <AccordionItem key={title} value={title}>
                <AccordionTrigger>{title}</AccordionTrigger>
                <AccordionContent>{detail}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </Playground>
  );
}
