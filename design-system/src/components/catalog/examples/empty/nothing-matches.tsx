"use client";

import { Search } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@tallwatch/ui/primitives/empty";
import { ToolbarSearch } from "@tallwatch/ui/primitives/toolbar";
import { useState } from "react";

const PEOPLE = ["Alex Morgan", "Priya Nair", "Jonas Weber"];

export default function MemberSearch() {
  const [query, setQuery] = useState("sam");
  const found = PEOPLE.filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const clear = () => {
    setQuery("");
    document.getElementById("member-search")?.focus();
  };

  return (
    <div className="flex min-h-72 w-full flex-col gap-4">
      <ToolbarSearch
        id="member-search"
        value={query}
        onValueChange={setQuery}
        label="Search members"
        placeholder="Search members"
      />
      {found.length > 0 ? (
        <ul className="flex flex-col gap-2 text-sm">
          {found.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      ) : (
        <Empty role="status" size="sm">
          <EmptyHeader>
            <EmptyMedia>
              <Icon icon={Search} />
            </EmptyMedia>
            <EmptyTitle>No members match</EmptyTitle>
            <EmptyDescription>Try a first or last name.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm" onClick={clear}>
              Clear search
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
}
