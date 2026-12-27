"use client";

import { Input } from "@tallwatch/ui/primitives/input";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  size: keysOf<NonNullable<ComponentProps<typeof Input>["size"]>>({ default: true, lg: true }),
  "aria-invalid": [false, true],
  disabled: [false, true],
} as const;

const code = (props: string) => `import { Input } from "@tallwatch/ui/primitives/input";

<Input${props} aria-label="Name" placeholder="Storefront" />`;

export default function InputPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <div className="w-full max-w-xs">
          <Input {...props} aria-label="Name" placeholder="Storefront" />
        </div>
      )}
    </Playground>
  );
}
