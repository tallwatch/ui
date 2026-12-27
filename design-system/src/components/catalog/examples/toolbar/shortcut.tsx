"use client";

import { Kbd } from "@tallwatch/ui/primitives/kbd";
import { Toolbar, ToolbarSearch } from "@tallwatch/ui/primitives/toolbar";
import { useEffect, useState } from "react";

export default function SearchShortcut() {
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key !== "/" || target.closest("input, textarea")) return;
      event.preventDefault();
      document.getElementById("subscriber-search")?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Toolbar>
      <ToolbarSearch
        id="subscriber-search"
        value={search}
        onValueChange={setSearch}
        label="Search subscribers"
        placeholder="Search by email"
        shortcut={<Kbd>/</Kbd>}
      />
    </Toolbar>
  );
}
