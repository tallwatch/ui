"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Props = ComponentProps<typeof Button>;

const CONTROLS = {
  variant: keysOf<NonNullable<Props["variant"]>>({
    default: true,
    outline: true,
    secondary: true,
    ghost: true,
    dashed: true,
    destructive: true,
    link: true,
    crumb: true,
  }),
  // The icon sizes need an icon in place of the label.
  size: keysOf<Exclude<NonNullable<Props["size"]>, `icon${string}`>>({
    default: true,
    xs: true,
    sm: true,
    lg: true,
  }),
  width: keysOf<NonNullable<Props["width"]>>({ auto: true, full: true, responsive: true }),
  shape: keysOf<NonNullable<Props["shape"]>>({ default: true, pill: true }),
  disabled: [false, true],
} as const;

const code = (props: string) => `import { Button } from "@tallwatch/ui/primitives/button";

<Button${props} onClick={runCheck}>
  Run check
</Button>`;

export default function ButtonPlayground() {
  return (
    <Playground controls={CONTROLS} defaults={{ width: "auto" }} code={code}>
      {(props) => (
        <div className="flex w-full max-w-xs justify-center">
          <Button {...props}>Run check</Button>
        </div>
      )}
    </Playground>
  );
}
