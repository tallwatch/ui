"use client";

import { ChevronDown, ChevronUp, X } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@tallwatch/ui/primitives/sheet";
import { useState } from "react";

const INCIDENTS = [
  { monitor: "Checkout API", detail: "Timed out for 12 minutes." },
  { monitor: "Image CDN", detail: "Returned 503 for 4 minutes." },
  { monitor: "Storefront", detail: "Certificate expired for an hour." },
];

export default function IncidentBrowser() {
  const [index, setIndex] = useState(0);
  const { monitor, detail } = INCIDENTS[index];

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Browse incidents
      </SheetTrigger>
      <SheetContent variant="detail" showCloseButton={false}>
        <SheetHeader layout="row" divided>
          <SheetTitle>{monitor}</SheetTitle>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Previous incident"
              disabled={index === 0}
              focusableWhenDisabled
              onClick={() => setIndex(index - 1)}
            >
              <Icon icon={ChevronUp} />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Next incident"
              disabled={index === INCIDENTS.length - 1}
              focusableWhenDisabled
              onClick={() => setIndex(index + 1)}
            >
              <Icon icon={ChevronDown} />
            </Button>
            <SheetClose
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Close" />
              }
            >
              <Icon icon={X} />
            </SheetClose>
          </div>
        </SheetHeader>
        <p className="px-4">{detail}</p>
      </SheetContent>
    </Sheet>
  );
}
