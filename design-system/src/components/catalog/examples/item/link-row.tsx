"use client";

import { ChevronRight, Globe } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import Link from "next/link";

export default function MonitorLink() {
  return (
    <div className="w-full max-w-md">
      <Item variant="outline" render={<Link href="#storefront" />}>
        <ItemMedia>
          <Icon icon={Globe} tone="muted" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle meta="4 min ago">Storefront</ItemTitle>
          <ItemDescription>Down in 4 of 6 regions</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Icon icon={ChevronRight} tone="muted" />
        </ItemActions>
      </Item>
    </div>
  );
}
