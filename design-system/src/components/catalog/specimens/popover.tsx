"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";
import { Separator } from "@tallwatch/ui/primitives/separator";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, REGION_OPTIONS } from "./fixtures";

const SIZES = keysOf<NonNullable<ComponentProps<typeof PopoverContent>["size"]>>({ default: true, lg: true, fit: true });
const VARIABLES = ["monitor.name", "monitor.url", "incident.status", "incident.opened_at"];

const FLUSH_CODE = `<PopoverContent variant="flush">
  <PopoverHeader>
    <PopoverTitle>Available variables</PopoverTitle>
    <PopoverDescription>Click a variable to insert it.</PopoverDescription>
  </PopoverHeader>
  <Separator />
  {/* the variable list */}
</PopoverContent>`;

const HOVER_CODE = `<Popover>
  <PopoverTrigger openOnHover delay={200} render={<Button variant="outline" />}>6 of 6 regions up</PopoverTrigger>
  <PopoverContent>{/* what each region reported */}</PopoverContent>
</Popover>`;

export default function PopoverSpecimen() {
  return (
    <>
      <Playground
        controls={{ size: SIZES, side: ["bottom", "top", "right", "left"], align: ["center", "start", "end"] }}
        defaults={{ side: "bottom", align: "center" }}
        code={(props) => `import {
  Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";

<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>Next check</PopoverTrigger>
  <PopoverContent${props}>
    <PopoverHeader>
      <PopoverTitle>In 24 seconds</PopoverTitle>
      <PopoverDescription>From 6 regions at once.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`}
      >
        {(props) => (
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Next check</PopoverTrigger>
            <PopoverContent {...props}>
              <PopoverHeader>
                <PopoverTitle>In 24 seconds</PopoverTitle>
                <PopoverDescription>From 6 regions at once.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        )}
      </Playground>
      <SpecimenSection title="Flush" note="The list runs to the edges and the header keeps its own padding." code={FLUSH_CODE}>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>Variables</PopoverTrigger>
          <PopoverContent variant="flush">
            <PopoverHeader>
              <PopoverTitle>Available variables</PopoverTitle>
              <PopoverDescription>Click a variable to insert it.</PopoverDescription>
            </PopoverHeader>
            <Separator />
            <ul className="flex flex-col gap-1 p-3 font-mono text-sm">
              {VARIABLES.map((name) => (
                <li key={name}>{`{{${name}}}`}</li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      </SpecimenSection>
      <SpecimenSection title="Open on hover" note="For detail people glance at, such as what each region reported." code={HOVER_CODE}>
        <Popover>
          <PopoverTrigger openOnHover delay={200} render={<Button variant="outline" />}>
            6 of 6 regions up
          </PopoverTrigger>
          <PopoverContent>
            <ul className="flex flex-col gap-1.5 text-sm">
              {REGION_OPTIONS.map((region) => (
                <li key={region.value} className="flex justify-between">
                  <span>{region.label}</span>
                  <span className="text-muted-foreground">Up</span>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      </SpecimenSection>
    </>
  );
}
