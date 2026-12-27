"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Label } from "@tallwatch/ui/primitives/label";
import { Playground } from "../playground";

const CONTROLS = {
  indeterminate: [false, true],
  "aria-invalid": [false, true],
  disabled: [false, true],
} as const;

const code = (props: string) => `import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Label } from "@tallwatch/ui/primitives/label";

<div className="flex items-center gap-2">
  <Checkbox id="ssl" defaultChecked${props} />
  <Label htmlFor="ssl">Check the certificate</Label>
</div>`;

export default function CheckboxPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <div className="flex items-center gap-2">
          <Checkbox id="play-checkbox" defaultChecked {...props} />
          <Label htmlFor="play-checkbox">Check the certificate</Label>
        </div>
      )}
    </Playground>
  );
}
