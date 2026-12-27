"use client";

import { Button } from "@tallwatch/ui/primitives/button";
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
import type { ComponentProps } from "react";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type ContentProps = ComponentProps<typeof DialogContent>;

const CONTROLS = {
  size: keysOf<NonNullable<ContentProps["size"]>>({ md: true, lg: true, xl: true, "2xl": true, "5xl": true }),
  variant: keysOf<NonNullable<ContentProps["variant"]>>({ default: true, flush: true }),
} as const;

const FLUSH_BODY = "min-h-0 flex-1 overflow-y-auto p-4";

const code = (props: string, { variant }: { variant: string }) => `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@tallwatch/ui/primitives/dialog";

<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>
    Monitor address
  </DialogTrigger>
  <DialogContent${props}>
    <DialogHeader>
      <DialogTitle>Monitor address</DialogTitle>
      <DialogDescription>Checked every minute.</DialogDescription>
    </DialogHeader>
    ${variant === "flush" ? `<div className="${FLUSH_BODY}">{body}</div>` : "{body}"}
    <DialogFooter showCloseButton />
  </DialogContent>
</Dialog>`;

export default function DialogPlayground() {
  return (
    <Playground controls={CONTROLS} defaults={{ size: "md" }} code={code}>
      {(props) => (
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Monitor address</DialogTrigger>
          <DialogContent {...props}>
            <DialogHeader>
              <DialogTitle>Monitor address</DialogTitle>
              <DialogDescription>Checked every minute.</DialogDescription>
            </DialogHeader>
            <div className={props.variant === "flush" ? FLUSH_BODY : undefined}>
              <Field>
                <FieldLabel htmlFor="dialog-playground-url">URL</FieldLabel>
                <Input id="dialog-playground-url" readOnly value="https://www.harborpine.example" />
              </Field>
            </div>
            <DialogFooter showCloseButton />
          </DialogContent>
        </Dialog>
      )}
    </Playground>
  );
}
