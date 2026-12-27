"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { useState } from "react";
import { toast } from "sonner";

const PEOPLE = ["Alex Morgan", "Priya Nair", "Jonas Weber"];

export default function RemoveWithUndo() {
  const [people, setPeople] = useState(PEOPLE);

  function remove(name: string) {
    setPeople((current) => current.filter((person) => person !== name));
    toast.success(`${name} removed from on-call`, {
      duration: 10_000,
      action: {
        label: "Undo",
        onClick: () =>
          setPeople((current) =>
            PEOPLE.filter((p) => p === name || current.includes(p)),
          ),
      },
    });
  }

  return (
    <ul className="flex w-full max-w-xs flex-col gap-2 text-sm">
      {people.map((name) => (
        <li key={name} className="flex items-center justify-between">
          {name}
          <Button
            variant="outline"
            size="sm"
            aria-label={`Remove ${name}`}
            onClick={() => remove(name)}
          >
            Remove
          </Button>
        </li>
      ))}
    </ul>
  );
}
