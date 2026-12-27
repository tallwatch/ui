"use client";

import { CodeView } from "@tallwatch/ui/primitives/code-block";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type ViewProps = ComponentProps<typeof CodeView>;

const CONTROLS = {
  variant: keysOf<NonNullable<ViewProps["variant"]>>({ default: true, embedded: true, destructive: true }),
  size: keysOf<NonNullable<ViewProps["size"]>>({ default: true, sm: true }),
  wrap: [false, true],
  lineNumbers: [false, true],
} as const;

const CODE = `{
  "monitor": "Storefront",
  "state": "down",
  "message": "The page answered with 503 Service Unavailable in 4 of 6 regions, so an incident is open"
}`;

export default function CodeBlockPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(props) => `import { CodeView } from "@tallwatch/ui/primitives/code-block";

<CodeView code={code} title="state.json" language="json"${props} />`}
    >
      {(props) => (
        <div className="w-full max-w-lg">
          <CodeView code={CODE} title="state.json" language="json" {...props} />
        </div>
      )}
    </Playground>
  );
}
