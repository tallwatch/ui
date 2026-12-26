"use client";

import { Globe } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@tallwatch/ui/primitives/avatar";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, PEOPLE } from "./fixtures";

const SIZES = keysOf<NonNullable<ComponentProps<typeof Avatar>["size"]>>({
  default: true,
  xs: true,
  sm: true,
  lg: true,
  xl: true,
});

const LOGO_CODE = `<Avatar size="lg">
  <AvatarImage src={page.logo} alt="" />
  <AvatarFallback kind="org">{page.name}</AvatarFallback>
</Avatar>

<Avatar size="xs">
  {favicon ? <AvatarImage src={favicon} alt="" /> : null}
  <AvatarFallback><Icon icon={Globe} size="xs" tone="muted" /></AvatarFallback>
</Avatar>`;

const GROUP_CODE = `<AvatarGroup>
  {members.slice(0, 3).map((member) => (
    <Avatar key={member.id} size="sm"><AvatarFallback>{member.name}</AvatarFallback></Avatar>
  ))}
  <AvatarGroupCount>+3</AvatarGroupCount>
</AvatarGroup>`;

export default function AvatarSpecimen() {
  return (
    <>
      <Playground
        controls={{ size: SIZES, kind: ["person", "org"] }}
        code={(_, { size, kind }) => `import {
  Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage,
} from "@tallwatch/ui/primitives/avatar";

<Avatar${size === "default" ? "" : ` size="${size}"`}>
  <AvatarFallback${kind === "org" ? ' kind="org"' : ""}>${kind === "org" ? "Harbor & Pine" : "Alex Morgan"}</AvatarFallback>
</Avatar>`}
      >
        {({ size, kind }) => (
          <Avatar size={size}>
            <AvatarFallback kind={kind}>{kind === "org" ? "Harbor & Pine" : "Alex Morgan"}</AvatarFallback>
          </Avatar>
        )}
      </Playground>
      <SpecimenSection title="Logos and favicons" note="A site without a favicon gets a globe, not a face." code={LOGO_CODE}>
        <div className="flex items-center gap-3">
          <Avatar size="lg">
            <AvatarImage src="/icon.svg" alt="Tallwatch" />
            <AvatarFallback kind="org">Tallwatch</AvatarFallback>
          </Avatar>
          <Avatar size="xs">
            <AvatarFallback>
              <Icon icon={Globe} size="xs" tone="muted" />
            </AvatarFallback>
          </Avatar>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Group" note="The count takes the size of the avatars beside it." code={GROUP_CODE}>
        <div className="flex items-center gap-8">
          {(["sm", "default"] as const).map((size) => (
            <AvatarGroup key={size}>
              {PEOPLE.map((name) => (
                <Avatar key={name} size={size}>
                  <AvatarFallback>{name}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>+3</AvatarGroupCount>
            </AvatarGroup>
          ))}
        </div>
      </SpecimenSection>
    </>
  );
}
