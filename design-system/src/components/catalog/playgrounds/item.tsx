"use client";

import { Globe } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type ItemProps = ComponentProps<typeof Item>;

const CONTROLS = {
  variant: keysOf<NonNullable<ItemProps["variant"]>>({ outline: true, default: true, muted: true }),
  size: keysOf<NonNullable<ItemProps["size"]>>({ default: true, sm: true, xs: true, flush: true }),
} as const;

const code = (props: string) => `import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";

<Item${props}>
  <ItemMedia>
    <Icon icon={Globe} tone="muted" />
  </ItemMedia>
  <ItemContent>
    <ItemTitle>Storefront</ItemTitle>
    <ItemDescription>Checked from 6 regions every minute. The last check was 12 seconds ago.</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button variant="outline" size="sm">Pause</Button>
  </ItemActions>
</Item>`;

export default function ItemPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {(props) => (
        <div className="w-full max-w-md">
          <Item {...props}>
            <ItemMedia>
              <Icon icon={Globe} tone="muted" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Storefront</ItemTitle>
              <ItemDescription>
                Checked from 6 regions every minute. The last check was 12 seconds ago.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                Pause
              </Button>
            </ItemActions>
          </Item>
        </div>
      )}
    </Playground>
  );
}
