"use client";

import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import { Separator } from "@tallwatch/ui/primitives/separator";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  orientation: keysOf<NonNullable<ComponentProps<typeof Separator>["orientation"]>>({ horizontal: true, vertical: true }),
  layout: ["inset", "edge to edge"],
} as const;

const looks = (vertical: boolean, edge: boolean) => ({
  row: `flex${vertical ? "" : " flex-col"}${edge ? "" : " gap-4"}`,
  block: edge ? "p-4" : undefined,
});

export default function SeparatorPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      defaults={{ orientation: "horizontal" }}
      code={(_, { orientation, layout }) => {
        const vertical = orientation === "vertical";
        const edge = layout === "edge to edge";
        const { row, block } = looks(vertical, edge);
        const open = block ? `<p className="${block}">` : "<p>";
        return `import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import { Separator } from "@tallwatch/ui/primitives/separator";

<Panel>
  <PanelContent${edge ? ' padding="none"' : ""}>
    <div className="${row}">
      ${open}Linen apron</p>
      <Separator${vertical ? ' orientation="vertical"' : ""} />
      ${open}Arrives on Friday</p>
    </div>
  </PanelContent>
</Panel>`;
      }}
    >
      {({ orientation, layout }) => {
        const edge = layout === "edge to edge";
        const { row, block } = looks(orientation === "vertical", edge);
        return (
          <div className="w-full max-w-xs text-sm">
            <Panel>
              <PanelContent padding={edge ? "none" : "default"}>
                <div className={row}>
                  <p className={block}>Linen apron</p>
                  <Separator orientation={orientation} />
                  <p className={block}>Arrives on Friday</p>
                </div>
              </PanelContent>
            </Panel>
          </div>
        );
      }}
    </Playground>
  );
}
