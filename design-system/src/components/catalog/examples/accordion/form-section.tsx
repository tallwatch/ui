"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@tallwatch/ui/primitives/accordion";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { type FormEvent, useState } from "react";

export default function AdvancedSettings() {
  const [saved, setSaved] = useState("");

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const timeout = new FormData(event.currentTarget).get("timeout");
    setSaved(`Saved with a timeout of ${timeout} seconds.`);
  };

  return (
    <form onSubmit={save} className="flex w-full max-w-md flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="monitor-url">Address</FieldLabel>
        <Input id="monitor-url" defaultValue="harborandpine.example" />
      </Field>
      <Accordion>
        <AccordionItem value="request">
          <AccordionTrigger>Request settings</AccordionTrigger>
          <AccordionContent keepMounted>
            <div className="text-foreground">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="monitor-timeout">
                    Timeout in seconds
                  </FieldLabel>
                  <Input
                    id="monitor-timeout"
                    name="timeout"
                    type="number"
                    defaultValue="15"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="monitor-agent">User agent</FieldLabel>
                  <Input id="monitor-agent" name="agent" />
                </Field>
              </FieldGroup>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <div className="flex items-center gap-3">
        <Button type="submit">Save</Button>
        <p role="status" className="text-sm text-muted-foreground">
          {saved}
        </p>
      </div>
    </form>
  );
}
