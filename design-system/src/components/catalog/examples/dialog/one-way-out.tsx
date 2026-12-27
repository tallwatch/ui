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

export default function SaveApiKey() {
  return (
    <Dialog disablePointerDismissal>
      <DialogTrigger render={<Button variant="outline" />}>
        Create key
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Save your API key</DialogTitle>
          <DialogDescription>
            This is the only time the full key is shown. Copy it now.
          </DialogDescription>
        </DialogHeader>
        <CopyButton value="hp_live_example_key" layout="value" />
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  );
}
