"use client";

import { Search, X } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@tallwatch/ui/primitives/input-group";
import { useRef, useState } from "react";

const MONITORS = [
  "Storefront",
  "Checkout API",
  "Product search",
  "Order queue worker",
  "Image CDN",
];

export default function MonitorSearch() {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("ch");
  const found = MONITORS.filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const clear = () => {
    setQuery("");
    input.current?.focus();
  };

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <InputGroup>
        <InputGroupInput
          ref={input}
          aria-label="Search monitors"
          placeholder="Search monitors"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <InputGroupAddon>
          <Icon icon={Search} />
        </InputGroupAddon>
        {query ? (
          <InputGroupAddon align="inline-end">
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Clear search"
              onClick={clear}
            >
              <Icon icon={X} />
            </Button>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      <p role="status" className="text-sm text-pretty text-muted-foreground">
        {found.join(", ") || "No monitor matches."}
      </p>
    </div>
  );
}
