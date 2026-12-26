"use client";

import { Clock } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Badge, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import { Button } from "@tallwatch/ui/primitives/button";
import { ChartSkeleton } from "@tallwatch/ui/primitives/chart-skeleton";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import {
  Panel,
  PanelActions,
  PanelContent,
  PanelFooter,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@tallwatch/ui/primitives/select";
import { type ComponentProps, useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, RANGE_OPTIONS, REGION_OPTIONS } from "./fixtures";

type ContentProps = ComponentProps<typeof PanelContent>;

const SIZES = keysOf<NonNullable<ComponentProps<typeof Panel>["size"]>>({ default: true, sm: true });
const PADDINGS = keysOf<NonNullable<ContentProps["padding"]>>({ default: true, sm: true, none: true });
const STACKS = keysOf<NonNullable<ContentProps["stack"]>>({ none: true, sm: true, md: true, lg: true });

const CHART_CODE = `<Panel>
  <PanelHeader>
    <PanelHeading><PanelTitle>Response time</PanelTitle></PanelHeading>
    <PanelActions layout="stack-mobile">
      <div className="w-full sm:w-28">
        <Select value={range} onValueChange={(next) => next && setRange(next)}>
          <SelectTrigger variant="secondary" size="sm" width="full" aria-label="Time range">
            <span className="flex items-center gap-1.5">
              <Icon icon={Clock} tone="muted" aria-hidden />
              {range}
            </span>
          </SelectTrigger>
          <SelectContent>{/* the ranges */}</SelectContent>
        </Select>
      </div>
    </PanelActions>
  </PanelHeader>
  <PanelContent padding="sm">{chart}</PanelContent>
</Panel>`;

const LIST_CODE = `<Panel>
  <PanelHeader>
    <PanelHeading><PanelTitle>Regions</PanelTitle></PanelHeading>
  </PanelHeader>
  <PanelContent padding="none">
    <ul className="divide-y divide-border">
      {regions.map((region) => (
        <li key={region.value} className="flex items-center justify-between px-4 py-3 text-sm">
          {region.label}
          <Badge variant="up">{STATE_LABEL.up}</Badge>
        </li>
      ))}
    </ul>
  </PanelContent>
</Panel>`;

const FORM_CODE = `<Panel>
  <PanelHeader>
    <PanelHeading><PanelTitle>Workspace</PanelTitle></PanelHeading>
  </PanelHeader>
  <PanelContent stack="md">{/* the fields */}</PanelContent>
  <PanelFooter>
    <Button type="button" variant="outline">Cancel</Button>
    <Button type="submit" disabled={!dirty}>Save changes</Button>
  </PanelFooter>
</Panel>`;

const BODIES_CODE = `<Panel>
  <PanelContent>{summary}</PanelContent>
  <PanelContent>{details}</PanelContent>
</Panel>`;

const Line = ({ children }: { children: string }) => <div className="rounded-md bg-muted px-3 py-2 text-sm">{children}</div>;

export default function PanelSpecimen() {
  const [range, setRange] = useState(RANGE_OPTIONS[0].value);
  return (
    <>
      <Playground
        controls={{ size: SIZES, padding: PADDINGS, stack: STACKS }}
        code={(_, { size, padding, stack }) => `import {
  Panel, PanelActions, PanelContent, PanelFooter, PanelHeader, PanelHeading, PanelTitle,
} from "@tallwatch/ui/primitives/panel";

<Panel${size === "default" ? "" : ` size="${size}"`}>
  <PanelHeader>
    <PanelHeading><PanelTitle>Status badge</PanelTitle></PanelHeading>
    <PanelActions><Button variant="secondary" size="sm">Copy HTML</Button></PanelActions>
  </PanelHeader>
  <PanelContent${padding === "default" ? "" : ` padding="${padding}"`}${stack === "none" ? "" : ` stack="${stack}"`}>
    {children}
  </PanelContent>
</Panel>`}
      >
        {({ size, ...content }) => (
          <div className="w-full max-w-md">
            <Panel size={size}>
              <PanelHeader>
                <PanelHeading>
                  <PanelTitle>Status badge</PanelTitle>
                </PanelHeading>
                <PanelActions>
                  <Button variant="secondary" size="sm">
                    Copy HTML
                  </Button>
                </PanelActions>
              </PanelHeader>
              <PanelContent {...content}>
                <Line>Harbor &amp; Pine, all systems operational</Line>
                <Line>Links to status.harborpine.example</Line>
              </PanelContent>
            </Panel>
          </div>
        )}
      </Playground>
      <SpecimenSection title="Chart" note="A choice in the header is a small select with an icon, never a segmented control." align="stretch" code={CHART_CODE}>
        <Panel>
          <PanelHeader>
            <PanelHeading>
              <PanelTitle>Response time</PanelTitle>
            </PanelHeading>
            <PanelActions layout="stack-mobile">
              <div className="w-full sm:w-28">
                <Select value={range} onValueChange={(next) => next && setRange(next)}>
                  <SelectTrigger variant="secondary" size="sm" width="full" aria-label="Time range">
                    <span className="flex items-center gap-1.5">
                      <Icon icon={Clock} tone="muted" aria-hidden />
                      {range}
                    </span>
                  </SelectTrigger>
                  <SelectContent>
                    {RANGE_OPTIONS.map(({ value, label }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </PanelActions>
          </PanelHeader>
          <PanelContent padding="sm">
            <ChartSkeleton />
          </PanelContent>
        </Panel>
      </SpecimenSection>
      <SpecimenSection title="List" note="The lines between rows reach the edges, and each row keeps its own space." align="stretch" code={LIST_CODE}>
        <Panel>
          <PanelHeader>
            <PanelHeading>
              <PanelTitle>Regions</PanelTitle>
            </PanelHeading>
          </PanelHeader>
          <PanelContent padding="none">
            <ul className="divide-y divide-border">
              {REGION_OPTIONS.slice(0, 3).map((region) => (
                <li key={region.value} className="flex items-center justify-between px-4 py-3 text-sm">
                  {region.label}
                  <Badge variant="up">{STATE_LABEL.up}</Badge>
                </li>
              ))}
            </ul>
          </PanelContent>
        </Panel>
      </SpecimenSection>
      <SpecimenSection title="Form" note="The submit button comes last, and the buttons stack on phones." align="stretch" code={FORM_CODE}>
        <Panel>
          <PanelHeader>
            <PanelHeading>
              <PanelTitle>Workspace</PanelTitle>
            </PanelHeading>
          </PanelHeader>
          <PanelContent stack="md">
            <Field>
              <FieldLabel htmlFor="ds-panel-name">Workspace name</FieldLabel>
              <Input id="ds-panel-name" defaultValue="Harbor & Pine" />
            </Field>
          </PanelContent>
          <PanelFooter>
            <Button type="button" variant="outline">Cancel</Button>
            <Button type="submit">Save changes</Button>
          </PanelFooter>
        </Panel>
      </SpecimenSection>
      <SpecimenSection title="No header, two bodies" note="Bodies that follow each other get a line between them." align="stretch" code={BODIES_CODE}>
        <Panel>
          <PanelContent><p className="text-sm">6 of 6 regions say the Storefront is up.</p></PanelContent>
          <PanelContent><p className="text-sm text-muted-foreground">Last check 12 seconds ago.</p></PanelContent>
        </Panel>
      </SpecimenSection>
    </>
  );
}
