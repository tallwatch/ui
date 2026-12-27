"use client";

import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import { Separator } from "@tallwatch/ui/primitives/separator";

export default function OrderDelivery() {
  return (
    <div className="w-full max-w-sm text-sm">
      <Panel>
        <PanelContent padding="none">
          <p className="p-4">Linen apron and oak stool</p>
          <Separator />
          <p className="p-4 text-muted-foreground">Arrives on Friday</p>
        </PanelContent>
      </Panel>
    </div>
  );
}
