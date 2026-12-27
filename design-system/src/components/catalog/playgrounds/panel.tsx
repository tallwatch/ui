"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Panel,
  PanelActions,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type ContentProps = ComponentProps<typeof PanelContent>;

const CONTROLS = {
  size: keysOf<NonNullable<ComponentProps<typeof Panel>["size"]>>({ default: true, sm: true }),
  padding: keysOf<NonNullable<ContentProps["padding"]>>({ default: true, sm: true, none: true }),
  stack: keysOf<NonNullable<ContentProps["stack"]>>({ none: true, sm: true, md: true, lg: true }),
} as const;

const prop = (name: string, value: string, usual: string) => (value === usual ? "" : ` ${name}="${value}"`);

const Line = ({ children }: { children: string }) => (
  <p className="rounded-md bg-muted px-3 py-2 text-sm">{children}</p>
);

export default function PanelPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { size, padding, stack }) => `import {
  Panel,
  PanelActions,
  PanelContent,
  PanelHeader,
  PanelHeading,
  PanelTitle,
} from "@tallwatch/ui/primitives/panel";

<Panel${prop("size", size, "default")}>
  <PanelHeader>
    <PanelHeading>
      <PanelTitle>Status page</PanelTitle>
    </PanelHeading>
    <PanelActions>
      <Button variant="secondary">Open</Button>
    </PanelActions>
  </PanelHeader>
  <PanelContent${prop("padding", padding, "default")}${prop("stack", stack, "none")}>
    {children}
  </PanelContent>
</Panel>`}
    >
      {({ size, ...content }) => (
        <div className="w-full max-w-md">
          <Panel size={size}>
            <PanelHeader>
              <PanelHeading>
                <PanelTitle>Status page</PanelTitle>
              </PanelHeading>
              <PanelActions>
                <Button variant="secondary">Open</Button>
              </PanelActions>
            </PanelHeader>
            <PanelContent {...content}>
              <Line>Harbor &amp; Pine, all systems operational</Line>
              <Line>status.harborpine.example</Line>
            </PanelContent>
          </Panel>
        </div>
      )}
    </Playground>
  );
}
