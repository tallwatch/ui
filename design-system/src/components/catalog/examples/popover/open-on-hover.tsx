"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";

const REGIONS = [
  { name: "Frankfurt", result: "Up" },
  { name: "Ashburn", result: "Up" },
  { name: "Hillsboro", result: "Up" },
  { name: "Singapore", result: "Timed out" },
];

export default function RegionResults() {
  return (
    <Popover>
      <PopoverTrigger
        openOnHover
        delay={200}
        closeDelay={120}
        render={<Button variant="outline" />}
      >
        3 of 4 regions up
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Last check of Storefront</PopoverTitle>
        <ul className="flex flex-col gap-1.5">
          {REGIONS.map(({ name, result }) => (
            <li key={name} className="flex justify-between">
              {name}
              <span className="text-muted-foreground">{result}</span>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
