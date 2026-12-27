import { Panel, PanelContent, PanelHeader, PanelHeading, PanelTitle } from "@tallwatch/ui/primitives/panel";
import { Specimen } from "./specimen";

export function NestedRadius() {
  return (
    <Specimen>
      <Panel>
        <PanelHeader>
          <PanelHeading>
            <PanelTitle>Response time</PanelTitle>
          </PanelHeading>
        </PanelHeader>
        <PanelContent>
          <p className="text-sm text-muted-foreground">Tray 12px, gap 4px, body 8px.</p>
        </PanelContent>
      </Panel>
    </Specimen>
  );
}
