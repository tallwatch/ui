"use client";

import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";

const ITEMS = [
  { name: "Linen apron", price: 38 },
  { name: "Oak stool", price: 145 },
];

export default function OrderSummary() {
  const total = ITEMS.reduce((sum, { price }) => sum + price, 0);

  return (
    <div className="w-full max-w-sm text-sm">
      <Panel>
        <PanelContent stack="sm">
          {ITEMS.map(({ name, price }) => (
            <div key={name} className="flex justify-between">
              <span>{name}</span>
              <span className="tabular-nums">${price}</span>
            </div>
          ))}
        </PanelContent>
        <PanelContent>
          <div className="flex justify-between font-medium">
            <span>Total</span>
            <span className="tabular-nums">${total}</span>
          </div>
        </PanelContent>
      </Panel>
    </div>
  );
}
