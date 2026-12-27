"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@tallwatch/ui/primitives/avatar";

const SHOWN = ["Alex Morgan", "Priya Nair", "Jonas Weber"];
const REST = 5;

export default function OnCall() {
  return (
    <AvatarGroup
      role="img"
      aria-label={`On call: ${SHOWN.join(", ")} and ${REST} more`}
    >
      {SHOWN.map((name) => (
        <Avatar key={name}>
          <AvatarFallback>{name}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>+{REST}</AvatarGroupCount>
    </AvatarGroup>
  );
}
