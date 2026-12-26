"use client";

import { ActionButton } from "@tallwatch/ui/primitives/action-button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@tallwatch/ui/primitives/alert-dialog";
import { Button } from "@tallwatch/ui/primitives/button";
import { type ComponentProps, useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const DELETE_CODE = `import { ActionButton } from "@tallwatch/ui/primitives/action-button";
import {
  AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@tallwatch/ui/primitives/alert-dialog";

<AlertDialog open={open} onOpenChange={(next) => !remove.isPending && setOpen(next)}>
  <AlertDialogTrigger render={<Button variant="destructive" />}>Delete monitor</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this monitor?</AlertDialogTitle>
      <AlertDialogDescription>
        {monitor.name} stops running, and its check history, incidents, alerts and
        status page posts are deleted. This can't be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel disabled={remove.isPending}>Cancel</AlertDialogCancel>
      <ActionButton
        variant="destructive"
        state={remove.status}
        pendingLabel="Deleting"
        successLabel="Deleted"
        errorLabel="Not deleted"
        onClick={() => remove.mutate()}
      >
        Delete monitor
      </ActionButton>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`;

const PLAIN_CODE = `<AlertDialogFooter>
  <AlertDialogCancel disabled={resolve.isPending}>Cancel</AlertDialogCancel>
  <ActionButton
    state={resolve.status}
    pendingLabel="Resolving"
    successLabel="Resolved"
    errorLabel="Not resolved"
    onClick={() => resolve.mutate()}
  >
    Resolve incident
  </ActionButton>
</AlertDialogFooter>`;

function Confirm({
  action,
  title,
  description,
  ...button
}: { action: string; title: string; description: string } & Pick<
  ComponentProps<typeof ActionButton>,
  "variant" | "pendingLabel" | "successLabel" | "errorLabel"
>) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const run = () => {
    setPending(true);
    setTimeout(() => {
      setPending(false);
      setOpen(false);
    }, 1500);
  };
  return (
    <AlertDialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
      <AlertDialogTrigger render={<Button variant={button.variant ?? "outline"} />}>{action}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
          <ActionButton {...button} state={pending ? "pending" : "idle"} onClick={run}>
            {action}
          </ActionButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default function AlertDialogSpecimen() {
  return (
    <>
      <SpecimenSection title="Delete something" note="Focus starts on Cancel, so a stray Enter deletes nothing. Confirm it to see the pending state." code={DELETE_CODE}>
        <Confirm
          variant="destructive"
          action="Delete monitor"
          title="Delete this monitor?"
          description="Gift cards stops running, and its check history, incidents, alerts and status page posts are deleted. This can't be undone."
          pendingLabel="Deleting"
          successLabel="Deleted"
          errorLabel="Not deleted"
        />
      </SpecimenSection>
      <SpecimenSection title="Nothing is deleted" note="Use the default button style when the action has effects people should know about but loses nothing." code={PLAIN_CODE}>
        <Confirm
          action="Resolve incident"
          title="Resolve this incident?"
          description="Marks it closed and stops alerts. If checks still fail after a short cooldown, Tallwatch opens a new incident."
          pendingLabel="Resolving"
          successLabel="Resolved"
          errorLabel="Not resolved"
        />
      </SpecimenSection>
    </>
  );
}
