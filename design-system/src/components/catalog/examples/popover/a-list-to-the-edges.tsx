"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@tallwatch/ui/primitives/popover";
import { Separator } from "@tallwatch/ui/primitives/separator";
import { Textarea } from "@tallwatch/ui/primitives/textarea";
import { useState } from "react";

const VARIABLES = [
  { name: "{{monitor.name}}", sample: "Checkout API" },
  { name: "{{monitor.url}}", sample: "https://api.harborpine.example" },
  { name: "{{incident.status}}", sample: "investigating" },
];

export default function MessageTemplate() {
  const [message, setMessage] = useState("Down: ");

  return (
    <div className="flex w-full max-w-sm flex-col items-end gap-2">
      <Textarea
        aria-label="Alert message"
        size="md"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          Variables
        </PopoverTrigger>
        <PopoverContent variant="flush" size="lg" align="end">
          <PopoverHeader>
            <PopoverTitle>Variables</PopoverTitle>
            <PopoverDescription>
              Pick one to add it to the message.
            </PopoverDescription>
          </PopoverHeader>
          <Separator />
          <div className="p-1">
            {VARIABLES.map(({ name, sample }) => (
              <Item
                key={name}
                size="xs"
                render={
                  <button
                    type="button"
                    onClick={() => setMessage(message + name)}
                  />
                }
              >
                <ItemContent>
                  <ItemTitle>{name}</ItemTitle>
                  <ItemDescription>{sample}</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
