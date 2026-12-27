"use client";

import { Bell } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@tallwatch/ui/primitives/empty";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";

export default function NoIncidents() {
  return (
    <div className="w-full max-w-md">
      <Panel>
        <PanelHeader>
          <PanelHeading>
            <PanelTitle>Open incidents</PanelTitle>
          </PanelHeading>
        </PanelHeader>
        <PanelContent padding="none">
          <Empty size="sm">
            <EmptyHeader>
              <EmptyMedia>
                <Icon icon={Bell} />
              </EmptyMedia>
              <EmptyTitle>All quiet</EmptyTitle>
              <EmptyDescription>
                An incident opens when most regions agree a monitor is down.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </PanelContent>
      </Panel>
    </div>
  );
}
