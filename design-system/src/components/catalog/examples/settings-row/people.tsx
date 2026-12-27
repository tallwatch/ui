"use client";

import { Avatar, AvatarFallback } from "@tallwatch/ui/primitives/avatar";
import { Badge } from "@tallwatch/ui/primitives/badge";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  SettingsGroup,
  SettingsRow,
} from "@tallwatch/ui/primitives/settings-row";
import { useState } from "react";

const PEOPLE = [
  { name: "Alex Morgan", email: "alex@harborpine.example", owner: true },
  { name: "Priya Nair", email: "priya@harborpine.example" },
  { name: "Jonas Weber", email: "jonas@harborpine.example" },
];

export default function Members() {
  const [members, setMembers] = useState(PEOPLE);

  return (
    <SettingsGroup>
      {members.map(({ name, email, owner }) => (
        <SettingsRow
          key={email}
          media={
            <Avatar>
              <AvatarFallback>{name}</AvatarFallback>
            </Avatar>
          }
          label={
            <>
              {name}
              {owner ? <Badge variant="secondary">Owner</Badge> : null}
            </>
          }
          description={email}
        >
          {owner ? null : (
            <Button
              variant="outline"
              size="sm"
              aria-label={`Remove ${name}`}
              onClick={() =>
                setMembers(members.filter((member) => member.email !== email))
              }
            >
              Remove
            </Button>
          )}
        </SettingsRow>
      ))}
    </SettingsGroup>
  );
}
