"use client";

import { ChevronRight, Globe, Mail, Webhook } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Badge } from "@tallwatch/ui/primitives/badge";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf } from "./fixtures";

type ItemProps = ComponentProps<typeof Item>;

const VARIANTS = keysOf<NonNullable<ItemProps["variant"]>>({ outline: true, default: true, muted: true });
const SIZES = keysOf<NonNullable<ItemProps["size"]>>({ default: true, sm: true, xs: true, flush: true });
const CHANNELS = [
  { icon: Mail, name: "Default Alerts", detail: "Email to every member", state: "Sent", tone: "success" },
  {
    icon: Webhook,
    name: "Ticket system shared by support, the warehouse and the shop floor",
    detail: "tickets.harborpine.example",
    state: "Failed",
    tone: "danger",
  },
  { icon: Mail, name: "Priya's email", detail: "priya@harborpine.example", state: "Suppressed", tone: "secondary" },
] as const;

const LINK_CODE = `<Item variant="outline" render={<Link href={monitor.href} />}>
  <ItemMedia><Icon icon={Globe} tone="muted" /></ItemMedia>
  <ItemContent>
    <ItemTitle meta="4 min ago">Storefront</ItemTitle>
    <ItemDescription>4 of 6 regions failing</ItemDescription>
  </ItemContent>
  <ItemActions><Icon icon={ChevronRight} tone="muted" /></ItemActions>
</Item>`;

const GROUP_CODE = `<ItemGroup variant="outline">
  {channels.map((channel) => (
    <Item key={channel.id} size="sm">
      <ItemMedia><Icon icon={channel.icon} tone="muted" /></ItemMedia>
      <ItemContent>
        <ItemTitle>{channel.name}</ItemTitle>
        <ItemDescription>{channel.detail}</ItemDescription>
      </ItemContent>
      <ItemActions><Badge variant={channel.tone}>{channel.state}</Badge></ItemActions>
    </Item>
  ))}
</ItemGroup>`;

const ALIGN_CODE = `<Item variant="outline" align="start">
  <ItemContent>
    <ItemTitle>{monitor.name}</ItemTitle>
    <ItemDescription>{reason}</ItemDescription>
  </ItemContent>
  <ItemActions><Badge variant="up">Up</Badge></ItemActions>
</Item>`;

export default function ItemSpecimen() {
  return (
    <>
      <Playground
        controls={{ variant: VARIANTS, size: SIZES }}
        code={(props) => `import {
  Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle,
} from "@tallwatch/ui/primitives/item";

<Item${props}>
  <ItemMedia><Icon icon={Globe} tone="muted" /></ItemMedia>
  <ItemContent>
    <ItemTitle>status.harborpine.example</ItemTitle>
    <ItemDescription>Public status page</ItemDescription>
  </ItemContent>
  <ItemActions><Button variant="outline" size="sm">Open</Button></ItemActions>
</Item>`}
      >
        {(props) => (
          <div className="w-full max-w-md">
            <Item {...props}>
              <ItemMedia>
                <Icon icon={Globe} tone="muted" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>status.harborpine.example</ItemTitle>
                <ItemDescription>Public status page</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant="outline" size="sm">
                  Open
                </Button>
              </ItemActions>
            </Item>
          </div>
        )}
      </Playground>
      <SpecimenSection title="As a link" note="The whole row tints on hover. When the title is too long, the time beside it stays in view." code={LINK_CODE}>
        <div className="w-full max-w-md">
          <Item variant="outline" render={<a href="#item" />}>
            <ItemMedia>
              <Icon icon={Globe} tone="muted" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle meta="4 min ago">Storefront</ItemTitle>
              <ItemDescription>4 of 6 regions failing</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Icon icon={ChevronRight} tone="muted" />
            </ItemActions>
          </Item>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Group" note="One outline around the list, with a line between rows. Long titles are cut short before the badge moves." code={GROUP_CODE}>
        <div className="w-full max-w-md">
          <ItemGroup variant="outline">
            {CHANNELS.map((channel) => (
              <Item key={channel.name} size="sm">
                <ItemMedia>
                  <Icon icon={channel.icon} tone="muted" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{channel.name}</ItemTitle>
                  <ItemDescription>{channel.detail}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Badge variant={channel.tone}>{channel.state}</Badge>
                </ItemActions>
              </Item>
            ))}
          </ItemGroup>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Tall rows" note="Align a tall row to the top, so the badge stays level with the title. Descriptions stop at two lines." code={ALIGN_CODE}>
        <div className="w-full max-w-md">
          <Item variant="outline" align="start">
            <ItemContent>
              <ItemTitle>Storefront</ItemTitle>
              <ItemDescription>
                Timed out after 15 seconds in Singapore and Sydney. The other 4 regions got a 200, so no incident opens.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge variant="up">Up</Badge>
            </ItemActions>
          </Item>
        </div>
      </SpecimenSection>
    </>
  );
}
