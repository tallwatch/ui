"use client";

import { ChartSkeleton } from "@tallwatch/ui/primitives/chart-skeleton";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import { SpecimenSection } from "../specimen-layout";

const AREA_CODE = `import { ChartSkeleton } from "@tallwatch/ui/primitives/chart-skeleton";

<ChartSkeleton variant="area" />`;

const BAR_CODE = `<ChartSkeleton variant="bar" />`;

const PANEL_CODE = `<Panel>
  <PanelHeader><PanelHeading><PanelTitle>Response time</PanelTitle></PanelHeading></PanelHeader>
  <PanelContent padding="sm">
    {isPending ? <ChartSkeleton /> : <ResponseTimeLine rows={rows} />}
  </PanelContent>
</Panel>`;

export default function ChartSkeletonSpecimen() {
  return (
    <>
      <SpecimenSection
        title="Response time"
        note="As tall as the real chart, with a row for the time axis."
        align="stretch"
        code={AREA_CODE}
      >
        <ChartSkeleton variant="area" />
      </SpecimenSection>
      <SpecimenSection
        title="Check timeline"
        note="A shorter strip, with rows for the times and the legend."
        align="stretch"
        code={BAR_CODE}
      >
        <ChartSkeleton variant="bar" />
      </SpecimenSection>
      <SpecimenSection
        title="In a panel"
        note="The real header stays while the data loads. Only the chart changes."
        align="stretch"
        code={PANEL_CODE}
      >
        <Panel>
          <PanelHeader>
            <PanelHeading>
              <PanelTitle>Response time</PanelTitle>
            </PanelHeading>
          </PanelHeader>
          <PanelContent padding="sm"><ChartSkeleton /></PanelContent>
        </Panel>
      </SpecimenSection>
    </>
  );
}
