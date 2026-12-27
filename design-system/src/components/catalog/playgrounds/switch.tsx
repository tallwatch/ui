"use client";

import { Label } from "@tallwatch/ui/primitives/label";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { Playground } from "../playground";

const CONTROLS = {
  defaultChecked: [true, false],
  disabled: [false, true],
} as const;

const code = (props: string) => `import { Label } from "@tallwatch/ui/primitives/label";
import { Switch } from "@tallwatch/ui/primitives/switch";

<div className="flex items-center gap-2">
  <Switch id="report"${props} />
  <Label htmlFor="report">Weekly report</Label>
</div>`;

export default function SwitchPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <div className="flex items-center gap-2">
          {/* The key is there because defaultChecked counts only on the first render. */}
          <Switch key={String(props.defaultChecked)} id="play-switch" {...props} />
          <Label htmlFor="play-switch">Weekly report</Label>
        </div>
      )}
    </Playground>
  );
}
