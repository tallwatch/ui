"use client";

import { Spinner } from "@tallwatch/ui/primitives/spinner";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  size: keysOf<NonNullable<ComponentProps<typeof Spinner>["size"]>>({ default: true, sm: true, lg: true }),
  text: [true, false],
} as const;

export default function SpinnerPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { size, text }) => {
        const props = size === "default" ? "" : ` size="${size}"`;
        return `import { Spinner } from "@tallwatch/ui/primitives/spinner";

${
  text
    ? `<p role="status" className="flex items-center gap-2 text-sm">
  <Spinner${props} />
  Searching monitors
</p>`
    : `<Spinner${props} label="Searching monitors" />`
}`;
      }}
    >
      {({ size, text }) =>
        text ? (
          <p role="status" className="flex items-center gap-2 text-sm">
            <Spinner size={size} />
            Searching monitors
          </p>
        ) : (
          <Spinner size={size} label="Searching monitors" />
        )
      }
    </Playground>
  );
}
