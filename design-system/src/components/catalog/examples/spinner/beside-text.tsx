"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Spinner } from "@tallwatch/ui/primitives/spinner";
import { useState } from "react";

export default function SearchStatus() {
  const [searching, setSearching] = useState(true);

  function search() {
    setSearching(true);
    setTimeout(() => setSearching(false), 2000);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p role="status" className="flex items-center gap-2 text-sm">
        {searching ? <Spinner /> : null}
        {searching ? "Searching monitors" : "3 monitors found"}
      </p>
      <Button variant="outline" size="sm" onClick={search}>
        Search again
      </Button>
    </div>
  );
}
