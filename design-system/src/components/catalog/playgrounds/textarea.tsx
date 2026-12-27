"use client";

import { Textarea } from "@tallwatch/ui/primitives/textarea";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  size: keysOf<NonNullable<ComponentProps<typeof Textarea>["size"]>>({ default: true, md: true, lg: true, xl: true }),
  mono: [false, true],
  "aria-invalid": [false, true],
  disabled: [false, true],
} as const;

const code = (props: string) => `import { Textarea } from "@tallwatch/ui/primitives/textarea";

<Textarea${props}
  aria-label="Note"
  value={note}
  onChange={(e) => setNote(e.target.value)}
/>`;

export default function TextareaPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <div className="w-full max-w-md">
          <Textarea {...props} aria-label="Note" defaultValue="Rolled back at 14:12." />
        </div>
      )}
    </Playground>
  );
}
