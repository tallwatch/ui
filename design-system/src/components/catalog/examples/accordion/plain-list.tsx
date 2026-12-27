"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@tallwatch/ui/primitives/accordion";
import { Badge } from "@tallwatch/ui/primitives/badge";

const SERVICES = [
  { name: "Storefront", detail: "99.98% uptime over the last 90 days." },
  { name: "Checkout API", detail: "99.95% uptime over the last 90 days." },
  { name: "Image CDN", detail: "100% uptime over the last 90 days." },
];

export default function ServiceStatus() {
  return (
    <div className="w-full max-w-xl">
      <Accordion variant="plain" multiple defaultValue={["Storefront"]}>
        {SERVICES.map(({ name, detail }) => (
          <AccordionItem key={name} value={name}>
            <AccordionTrigger>
              <span className="flex-1">{name}</span>
              <Badge variant="up">Up</Badge>
            </AccordionTrigger>
            <AccordionContent>{detail}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
