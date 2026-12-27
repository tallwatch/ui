"use client";

import { Mail, MessageSquare, ScrollText } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Badge } from "@tallwatch/ui/primitives/badge";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";

const CHANNELS = [
  {
    icon: Mail,
    name: "Email to everyone",
    detail: "3 people",
    status: "Sent",
    tone: "success",
  },
  {
    icon: ScrollText,
    name: "Ticket system shared by support, the warehouse and the shop floor",
    detail: "tickets.harborpine.example",
    status: "Failed",
    tone: "danger",
  },
  {
    icon: MessageSquare,
    name: "Shop floor chat",
    detail: "Paused by Priya Nair",
    status: "Skipped",
    tone: "secondary",
  },
] as const;

export default function AlertChannels() {
  return (
    <div className="w-full max-w-md">
      <ItemGroup variant="outline" aria-label="Alert channels">
        {CHANNELS.map(({ icon, name, detail, status, tone }) => (
          <Item key={name} size="sm">
            <ItemMedia>
              <Icon icon={icon} tone="muted" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
              <ItemDescription truncate>{detail}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge variant={tone}>{status}</Badge>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
