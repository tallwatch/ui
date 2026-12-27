"use client";

import { Checkbox } from "@tallwatch/ui/primitives/checkbox";
import { Label } from "@tallwatch/ui/primitives/label";

const MONITORS = [
  { id: "storefront", name: "Storefront" },
  {
    id: "checkout-api",
    name: "Checkout API with gift cards, discount codes and store credit",
  },
  { id: "image-cdn", name: "Image CDN" },
];

export default function MonitorsOnThePage() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      {MONITORS.map(({ id, name }) => (
        <div key={id} className="flex items-center gap-2">
          <Checkbox id={id} defaultChecked />
          <Label htmlFor={id}>
            <span className="line-clamp-1">{name}</span>
          </Label>
        </div>
      ))}
    </div>
  );
}
