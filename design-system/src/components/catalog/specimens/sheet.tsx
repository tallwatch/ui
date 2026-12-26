"use client";

import { X } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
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
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@tallwatch/ui/primitives/sheet";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf } from "./fixtures";

type ContentProps = ComponentProps<typeof SheetContent>;

const VARIANTS = keysOf<NonNullable<ContentProps["variant"]>>({ default: true, detail: true, wide: true });
const SIDES = keysOf<NonNullable<ContentProps["side"]>>({ right: true, left: true });

const CLOSE_CODE = `<SheetContent showCloseButton={false}>
  <SheetHeader layout="row" divided>
    <SheetTitle>Check detail</SheetTitle>
    <SheetClose render={<Button variant="ghost" size="icon-sm" aria-label="Close" />}>
      <Icon icon={X} />
    </SheetClose>
  </SheetHeader>
</SheetContent>`;

const FORM_CODE = `<Sheet disablePointerDismissal>
  <SheetTrigger render={<Button variant="outline" />}>Edit policy</SheetTrigger>
  <SheetContent variant="wide">
    <SheetHeader divided>
      <SheetTitle>Edit policy</SheetTitle>
      <SheetDescription>Applies on the next incident.</SheetDescription>
    </SheetHeader>
    <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
      <FieldSet layout="aside">
        <FieldLegend>Policy name</FieldLegend>
        <FieldGroup>{/* fields */}</FieldGroup>
      </FieldSet>
    </div>
    <div className="flex justify-end gap-2 border-t p-4 sm:px-6">
      <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
      <Button>Save changes</Button>
    </div>
  </SheetContent>
</Sheet>`;

const FIELDS = [
  ["Date", "Dec 9, 2026 at 13:58:04"],
  ["Status", "200"],
  ["Method", "GET"],
  ["Host", "www.harborpine.example"],
  ["Pathname", "/"],
  ["Latency", "182 ms"],
  ["Size", "46.2 KB"],
  ["Region", "Frankfurt"],
];
const DETAIL = (
  <dl className="flex flex-col gap-2 px-4 text-sm">
    {FIELDS.map(([name, value]) => (
      <div key={name} className="flex justify-between gap-4">
        <dt className="text-muted-foreground">{name}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

export default function SheetSpecimen() {
  return (
    <>
      <Playground
        controls={{ variant: VARIANTS, side: SIDES, divided: [false, true] }}
        code={(_, { variant, side, divided }) => `import {
  Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,
} from "@tallwatch/ui/primitives/sheet";

<Sheet>
  <SheetTrigger render={<Button variant="outline" />}>Open check</SheetTrigger>
  <SheetContent${variant === "default" ? "" : ` variant="${variant}"`}${side === "right" ? "" : ` side="${side}"`}>
    <SheetHeader${divided ? " divided" : ""}>
      <SheetTitle>Check detail</SheetTitle>
      <SheetDescription>Storefront from Frankfurt</SheetDescription>
    </SheetHeader>
    {/* the detail */}
  </SheetContent>
</Sheet>`}
      >
        {({ divided, ...props }) => (
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Open check</SheetTrigger>
            <SheetContent {...props}>
              <SheetHeader divided={divided}>
                <SheetTitle>Check detail</SheetTitle>
                <SheetDescription>Storefront from Frankfurt</SheetDescription>
              </SheetHeader>
              {DETAIL}
            </SheetContent>
          </Sheet>
        )}
      </Playground>
      <SpecimenSection title="Title and buttons in a row" note="For a header with its own buttons. Close moves in beside them, so turn off the corner button." code={CLOSE_CODE}>
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>Open check</SheetTrigger>
          <SheetContent showCloseButton={false}>
            <SheetHeader layout="row" divided>
              <SheetTitle>Check detail</SheetTitle>
              <SheetClose render={<Button variant="ghost" size="icon-sm" aria-label="Close" />}>
                <Icon icon={X} />
              </SheetClose>
            </SheetHeader>
            {DETAIL}
          </SheetContent>
        </Sheet>
      </SpecimenSection>
      <SpecimenSection title="A form with several sections" note="Wide, and full width on phones. The header and the buttons stay in view while the fields scroll. In the app this is FormSheet." code={FORM_CODE}>
        <Sheet disablePointerDismissal>
          <SheetTrigger render={<Button variant="outline" />}>Edit policy</SheetTrigger>
          <SheetContent variant="wide">
            <SheetHeader divided>
              <SheetTitle>Edit policy</SheetTitle>
              <SheetDescription>Applies on the next incident.</SheetDescription>
            </SheetHeader>
            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
              <FieldSet layout="aside">
                <FieldLegend>Policy name</FieldLegend>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="sheet-policy-name">Name</FieldLabel>
                    <Input id="sheet-policy-name" defaultValue="Production alerts" />
                    <FieldDescription>Shown when you assign this policy on a monitor.</FieldDescription>
                  </Field>
                </FieldGroup>
              </FieldSet>
            </div>
            <div className="flex justify-end gap-2 border-t p-4 sm:px-6">
              <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
              <Button>Save changes</Button>
            </div>
          </SheetContent>
        </Sheet>
      </SpecimenSection>
    </>
  );
}
