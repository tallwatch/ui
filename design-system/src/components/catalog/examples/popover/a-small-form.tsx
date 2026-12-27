"use client";

import { Pencil } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";
import { useState } from "react";

export default function RenameMonitor() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Product search");

  return (
    <div className="flex items-center gap-2">
      <span className="font-medium">{name}</span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button variant="ghost" size="icon-sm" aria-label="Rename" />
          }
        >
          <Icon icon={Pencil} />
        </PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Rename monitor</PopoverTitle>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              setName(String(form.get("name")));
              setOpen(false);
            }}
          >
            <Field>
              <FieldLabel htmlFor="rename-name">Name</FieldLabel>
              <Input
                id="rename-name"
                name="name"
                required
                defaultValue={name}
              />
            </Field>
            <Button type="submit">Save</Button>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
