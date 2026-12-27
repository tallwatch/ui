"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { Separator } from "@tallwatch/ui/primitives/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@tallwatch/ui/primitives/sheet";
import { Textarea } from "@tallwatch/ui/primitives/textarea";
import { useState } from "react";
import { toast } from "sonner";

export default function EditPolicy() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen} disablePointerDismissal>
      <SheetTrigger render={<Button variant="outline" />}>
        Edit policy
      </SheetTrigger>
      <SheetContent variant="wide">
        <SheetHeader divided>
          <SheetTitle>Edit policy</SheetTitle>
          <SheetDescription>
            Changes apply from the next incident.
          </SheetDescription>
        </SheetHeader>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
            toast.success("Policy saved");
          }}
        >
          <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="flex flex-col gap-6">
              <FieldSet layout="aside">
                <FieldLegend>Details</FieldLegend>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="policy-name">Name</FieldLabel>
                    <Input
                      id="policy-name"
                      required
                      defaultValue="Checkout alerts"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="policy-notes">Notes</FieldLabel>
                    <Textarea id="policy-notes" size="lg" />
                    <FieldDescription>
                      Shown to whoever gets the alert.
                    </FieldDescription>
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Separator />
              <FieldSet layout="aside">
                <FieldLegend>Who to alert</FieldLegend>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="policy-first">First</FieldLabel>
                    <Input id="policy-first" defaultValue="Priya Nair" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="policy-second">
                      After 10 minutes
                    </FieldLabel>
                    <Input id="policy-second" defaultValue="Alex Morgan" />
                  </Field>
                </FieldGroup>
              </FieldSet>
            </div>
          </div>
          <div className="flex justify-end gap-2 border-t p-4 sm:px-6">
            <SheetClose render={<Button variant="outline" />}>
              Cancel
            </SheetClose>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
