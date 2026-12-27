"use client";

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@tallwatch/ui/primitives/sheet";
import { useState } from "react";

const CHECKS = [
  { region: "Frankfurt", time: "13:58:04", status: "200", ms: 182 },
  { region: "Ashburn", time: "13:58:04", status: "200", ms: 96 },
  { region: "Singapore", time: "13:58:05", status: "503", ms: 1240 },
];

export default function CheckList() {
  const [open, setOpen] = useState(false);
  const [check, setCheck] = useState(CHECKS[0]);

  return (
    <div className="w-full max-w-sm">
      <ItemGroup variant="outline" role="group" aria-label="Checks">
        {CHECKS.map((row) => (
          <Item
            key={row.region}
            size="sm"
            render={
              <button
                type="button"
                onClick={() => {
                  setCheck(row);
                  setOpen(true);
                }}
              />
            }
          >
            <ItemContent>
              <ItemTitle>{row.region}</ItemTitle>
              <ItemDescription>
                {row.status} in {row.ms} ms
              </ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent variant="detail">
          <SheetHeader>
            <SheetTitle>Check from {check.region}</SheetTitle>
            <SheetDescription>Storefront, Dec 9, 2026</SheetDescription>
          </SheetHeader>
          <dl className="grid grid-cols-2 gap-2 px-4">
            <dt className="text-muted-foreground">Time</dt>
            <dd>{check.time}</dd>
            <dt className="text-muted-foreground">Status</dt>
            <dd>{check.status}</dd>
            <dt className="text-muted-foreground">Response time</dt>
            <dd>{check.ms} ms</dd>
          </dl>
        </SheetContent>
      </Sheet>
    </div>
  );
}
