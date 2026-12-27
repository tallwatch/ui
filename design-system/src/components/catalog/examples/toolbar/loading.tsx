"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import {
  Toolbar,
  ToolbarActions,
  ToolbarSearch,
} from "@tallwatch/ui/primitives/toolbar";
import { useEffect, useState } from "react";

export default function ToolbarLoading() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <Toolbar label="Filter monitors">
      {loading ? (
        <div className="h-8 w-full sm:w-64">
          <Skeleton />
        </div>
      ) : (
        <ToolbarSearch
          value={search}
          onValueChange={setSearch}
          label="Search monitors"
          placeholder="Search by name"
        />
      )}
      <ToolbarActions>
        <Button variant="outline" size="sm" onClick={() => setLoading(true)}>
          Load again
        </Button>
      </ToolbarActions>
    </Toolbar>
  );
}
