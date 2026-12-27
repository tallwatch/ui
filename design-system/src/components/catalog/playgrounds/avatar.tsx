"use client";

import { Avatar, AvatarFallback } from "@tallwatch/ui/primitives/avatar";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

const CONTROLS = {
  size: keysOf<NonNullable<ComponentProps<typeof Avatar>["size"]>>({
    default: true,
    xs: true,
    sm: true,
    lg: true,
    xl: true,
  }),
  kind: keysOf<NonNullable<ComponentProps<typeof AvatarFallback>["kind"]>>({ person: true, org: true }),
} as const;

const NAMES = { person: "Alex Morgan", org: "Harbor & Pine" };

export default function AvatarPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { size, kind }) => `import { Avatar, AvatarFallback } from "@tallwatch/ui/primitives/avatar";

<Avatar${size === "default" ? "" : ` size="${size}"`}>
  <AvatarFallback${kind === "org" ? ' kind="org"' : ""}>${NAMES[kind]}</AvatarFallback>
</Avatar>`}
    >
      {({ size, kind }) => (
        <Avatar size={size}>
          <AvatarFallback kind={kind}>{NAMES[kind]}</AvatarFallback>
        </Avatar>
      )}
    </Playground>
  );
}
