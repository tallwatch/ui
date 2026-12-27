"use client";

import { Search } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@tallwatch/ui/primitives/input-group";
import { Spinner } from "@tallwatch/ui/primitives/spinner";
import { useEffect, useState } from "react";

export default function MonitorSearch() {
  const [query, setQuery] = useState("checkout");
  const [settled, setSettled] = useState("");
  const searching = query !== settled;

  // Stands in for your own search request.
  useEffect(() => {
    const timer = setTimeout(() => setSettled(query), 1200);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="w-full max-w-xs">
      <InputGroup>
        <InputGroupInput
          aria-label="Search monitors"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <InputGroupAddon>
          {searching ? <Spinner label="Searching" /> : <Icon icon={Search} />}
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
