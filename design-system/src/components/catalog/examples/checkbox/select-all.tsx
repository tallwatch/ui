"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Label } from "@tallwatch/ui/primitives/label";
import { useState } from "react";

const MONITORS = [
  { id: "storefront", name: "Storefront" },
  { id: "checkout-api", name: "Checkout API" },
  { id: "product-search", name: "Product search" },
];

export default function SelectAll() {
  const [picked, setPicked] = useState(["storefront"]);
  const all = picked.length === MONITORS.length;

  const toggle = (id: string, on: boolean) =>
    setPicked(on ? [...picked, id] : picked.filter((p) => p !== id));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox
          id="all-monitors"
          checked={all}
          indeterminate={picked.length > 0 && !all}
          onCheckedChange={(on) =>
            setPicked(on ? MONITORS.map((m) => m.id) : [])
          }
        />
        <Label htmlFor="all-monitors">All monitors</Label>
      </div>
      {MONITORS.map(({ id, name }) => (
        <div key={id} className="flex items-center gap-2 ps-6">
          <Checkbox
            id={id}
            checked={picked.includes(id)}
            onCheckedChange={(on) => toggle(id, on)}
          />
          <Label htmlFor={id}>{name}</Label>
        </div>
      ))}
    </div>
  );
}
