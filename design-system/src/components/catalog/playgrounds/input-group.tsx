"use client";

import { Globe } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@tallwatch/ui/primitives/input-group";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Align = NonNullable<ComponentProps<typeof InputGroupAddon>["align"]>;

const CONTROLS = {
  align: keysOf<Align>({ "inline-start": true, "inline-end": true }),
  "aria-invalid": [false, true],
  disabled: [false, true],
} as const;

export default function InputGroupPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { align, disabled, "aria-invalid": invalid }) => `import { Globe } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@tallwatch/ui/primitives/input-group";

<InputGroup>
  <InputGroupInput${invalid ? " aria-invalid" : ""}${disabled ? " disabled" : ""} aria-label="Address" />
  <InputGroupAddon${align === "inline-start" ? "" : ` align="${align}"`}>
    <Icon icon={Globe} />
  </InputGroupAddon>
</InputGroup>`}
    >
      {({ align, ...input }) => (
        <div className="w-full max-w-xs">
          <InputGroup>
            <InputGroupInput {...input} aria-label="Address" defaultValue="harborpine.example" />
            <InputGroupAddon align={align}>
              <Icon icon={Globe} />
            </InputGroupAddon>
          </InputGroup>
        </div>
      )}
    </Playground>
  );
}
