"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@tallwatch/ui/primitives/dialog";

const REGIONS = ["Frankfurt", "Ashburn", "Singapore", "Sydney"];
const CHECKS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  time: `14:${30 - Math.floor(i / 4)}`,
  region: REGIONS[i % 4],
  ms: 150 + ((i * 37) % 120),
}));

export default function CheckLog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Check log
      </DialogTrigger>
      <DialogContent variant="flush" size="xl">
        <DialogHeader>
          <DialogTitle>
            Checkout API behind the Frankfurt load balancer, with gift cards
            and discount codes
          </DialogTitle>
          <DialogDescription>
            The last {CHECKS.length} checks.
          </DialogDescription>
        </DialogHeader>
        <section
          aria-label="Checks"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: it scrolls
          tabIndex={0}
          className="min-h-0 flex-1 overflow-y-auto p-4"
        >
          <ul className="flex flex-col gap-2">
            {CHECKS.map(({ id, time, region, ms }) => (
              <li key={id} className="flex gap-4 tabular-nums">
                <span className="text-muted-foreground">{time}</span>
                {region}
                <span className="ms-auto">200 in {ms} ms</span>
              </li>
            ))}
          </ul>
        </section>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  );
}
