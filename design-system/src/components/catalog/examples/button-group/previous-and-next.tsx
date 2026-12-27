"use client";

import { ChevronLeft, ChevronRight } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { ButtonGroup } from "@tallwatch/ui/primitives/button-group";
import { useState } from "react";

const MONITORS = ["Storefront", "Checkout API", "Product search"];

export default function StepThroughMonitors() {
  const [index, setIndex] = useState(0);

  return (
    <div className="flex items-center gap-4">
      <p aria-live="polite" className="w-28 text-sm">
        {MONITORS[index]}
      </p>
      <ButtonGroup aria-label="Step through monitors">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Previous monitor"
          disabled={index === 0}
          focusableWhenDisabled
          onClick={() => setIndex(index - 1)}
        >
          <Icon icon={ChevronLeft} />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Next monitor"
          disabled={index === MONITORS.length - 1}
          focusableWhenDisabled
          onClick={() => setIndex(index + 1)}
        >
          <Icon icon={ChevronRight} />
        </Button>
      </ButtonGroup>
    </div>
  );
}
