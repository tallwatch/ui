"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Label } from "@tallwatch/ui/primitives/label";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { Playground } from "../playground";

const CONTROLS = {
  control: ["switch", "checkbox"],
  disabled: [false, true],
} as const;

const PARTS = { switch: Switch, checkbox: Checkbox };
const NAMES = { switch: "Switch", checkbox: "Checkbox" };

export default function LabelPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { control, disabled }) => `import { Label } from "@tallwatch/ui/primitives/label";
import { ${NAMES[control]} } from "@tallwatch/ui/primitives/${control}";

<div className="flex items-center gap-2">
  <${NAMES[control]} id="show-paused" defaultChecked${disabled ? " disabled" : ""} />
  <Label htmlFor="show-paused">Show paused monitors</Label>
</div>`}
    >
      {({ control, disabled }) => {
        const Control = PARTS[control];
        return (
          <div className="flex items-center gap-2">
            <Control id="play-label" defaultChecked disabled={disabled} />
            <Label htmlFor="play-label">Show paused monitors</Label>
          </div>
        );
      }}
    </Playground>
  );
}
