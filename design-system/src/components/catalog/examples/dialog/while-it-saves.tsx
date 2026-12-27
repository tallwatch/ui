"use client";

import { ActionButton } from "@tallwatch/ui/primitives/action-button";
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
import {
  Field,
  FieldError,
  FieldLabel,
} from "@tallwatch/ui/primitives/field";
import { Input } from "@tallwatch/ui/primitives/input";
import { useState } from "react";

const TAKEN = "https://www.harborpine.example";

// Stands in for your request.
async function createMonitor(url: string) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return url === TAKEN ? "Storefront already checks this address." : null;
}

export default function NewMonitor() {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState(TAKEN);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setError(null);
    const problem = await createMonitor(url);
    setSaving(false);
    setError(problem);
    if (!problem) setOpen(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !saving && setOpen(next)}
      disablePointerDismissal
    >
      <DialogTrigger render={<Button variant="outline" />}>
        New monitor
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New monitor</DialogTitle>
          <DialogDescription>
            The first check runs as soon as you create it.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-6"
          onSubmit={(event) => {
            event.preventDefault();
            void save();
          }}
        >
          <Field data-invalid={error !== null}>
            <FieldLabel htmlFor="new-monitor-url">URL</FieldLabel>
            <Input
              id="new-monitor-url"
              type="url"
              required
              readOnly={saving}
              aria-invalid={error !== null}
              value={url}
              onChange={(event) => setUrl(event.target.value)}
            />
            {error ? <FieldError>{error}</FieldError> : null}
          </Field>
          <DialogFooter>
            <Button
              variant="outline"
              disabled={saving}
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <ActionButton
              type="submit"
              state={saving ? "pending" : "idle"}
              pendingLabel="Creating"
              successLabel="Created"
              errorLabel="Not created"
            >
              Create monitor
            </ActionButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
