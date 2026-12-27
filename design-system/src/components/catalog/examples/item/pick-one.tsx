"use client";

import { Check, Database, Globe, HeartPulse } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import { useState } from "react";

const TYPES = [
  { icon: Globe, name: "Website", detail: "A page or an API" },
  { icon: HeartPulse, name: "Heartbeat", detail: "A job that reports in" },
  { icon: Database, name: "Port", detail: "A database or mail server" },
];

export default function MonitorTypePicker() {
  const [picked, setPicked] = useState("Website");

  return (
    <div className="w-full max-w-md">
      <ItemGroup role="group" aria-label="Monitor type">
        {TYPES.map(({ icon, name, detail }) => (
          <Item
            key={name}
            size="xs"
            variant={name === picked ? "muted" : "default"}
            render={
              <button
                type="button"
                aria-pressed={name === picked}
                onClick={() => setPicked(name)}
              />
            }
          >
            <ItemMedia>
              <Icon icon={icon} tone="muted" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
              <ItemDescription>{detail}</ItemDescription>
            </ItemContent>
            {name === picked ? (
              <ItemActions>
                <Icon icon={Check} />
              </ItemActions>
            ) : null}
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
