"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@tallwatch/ui/primitives/dialog";
import { Field, FieldLabel } from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { type ComponentProps, useState } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, LONG_NAME, REGION_OPTIONS, responseMs } from "./fixtures";

const SIZES = keysOf<NonNullable<ComponentProps<typeof DialogContent>["size"]>>({
  md: true,
  lg: true,
  xl: true,
  "2xl": true,
  "3xl": true,
  "5xl": true,
});
// Four rounds of checks, a minute apart, six regions in each.
const USUAL = [152, 174, 203, 261, 304, 243];
const CHECKS = Array.from({ length: 24 }, (_, i) => ({
  time: `14:${30 - Math.floor(i / 6)}`,
  region: REGION_OPTIONS[i % 6].label,
  ms: responseMs(USUAL[i % 6], i),
}));

const FLUSH_CODE = `<DialogContent variant="flush" size="xl">
  <DialogHeader>
    <DialogTitle truncate>{monitor.name}</DialogTitle>
    <DialogDescription>The last 24 checks.</DialogDescription>
  </DialogHeader>
  <div className="min-h-0 flex-1 overflow-y-auto p-4">{checks}</div>
  <DialogFooter showCloseButton />
</DialogContent>`;

const ONE_WAY_CODE = `<DialogContent showCloseButton={false}>
  <DialogHeader>
    <DialogTitle>Save your API key</DialogTitle>
    <DialogDescription>
      This is the only time the full key is shown. Copy it now.
    </DialogDescription>
  </DialogHeader>
  <CopyButton value={apiKey} layout="value" fullWidth />
  <DialogFooter showCloseButton />
</DialogContent>`;

export default function DialogSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Playground
        controls={{ size: SIZES }}
        defaults={{ size: "md" }}
        code={(props) => `import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@tallwatch/ui/primitives/dialog";

<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger render={<Button variant="outline" />}>New monitor</DialogTrigger>
  <DialogContent${props}>
    <DialogHeader>
      <DialogTitle>New monitor</DialogTitle>
      <DialogDescription>The first check runs as soon as you create it.</DialogDescription>
    </DialogHeader>
    {/* the form */}
    <DialogFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
      <Button>Create monitor</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`}
      >
        {(props) => (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={<Button variant="outline" />}>New monitor</DialogTrigger>
            <DialogContent {...props}>
              <DialogHeader>
                <DialogTitle>New monitor</DialogTitle>
                <DialogDescription>The first check runs as soon as you create it.</DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel htmlFor="dlg-url">URL</FieldLabel>
                <Input id="dlg-url" defaultValue="https://www.harborpine.example" />
              </Field>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button>Create monitor</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </Playground>
      <SpecimenSection title="Long content" note="With the flush style, the header and footer stay put and only the body scrolls." code={FLUSH_CODE}>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Check log</DialogTrigger>
          <DialogContent variant="flush" size="xl">
            <DialogHeader>
              <DialogTitle truncate>{LONG_NAME}</DialogTitle>
              <DialogDescription>The last {CHECKS.length} checks.</DialogDescription>
            </DialogHeader>
            <ul className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4 text-sm">
              {CHECKS.map((check) => (
                <li key={`${check.time} ${check.region}`} className="flex gap-4 tabular-nums">
                  <span className="text-muted-foreground">{check.time}</span>
                  {check.region}
                  <span className="ms-auto">200 in {check.ms} ms</span>
                </li>
              ))}
            </ul>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      </SpecimenSection>
      <SpecimenSection title="One way out" note="Leave out the corner button when people must read something before they go." code={ONE_WAY_CODE}>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Create key</DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Save your API key</DialogTitle>
              <DialogDescription>This is the only time the full key is shown. Copy it now.</DialogDescription>
            </DialogHeader>
            <CopyButton value="tw_live_example_key" layout="value" fullWidth />
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      </SpecimenSection>
    </>
  );
}
