"use client";

import { ActionButton } from "@tallwatch/ui/primitives/action-button";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@tallwatch/ui/primitives/alert";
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
import { useState } from "react";

// Stands in for a request that the server turns down.
const removeMember = () =>
  new Promise<void>((_, reject) => setTimeout(reject, 1000));

export default function RemoveMember() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "pending" | "error">("idle");

  async function confirm() {
    setState("pending");
    try {
      await removeMember();
      setOpen(false);
    } catch {
      setState("error");
    }
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => state !== "pending" && setOpen(next)}
      onOpenChangeComplete={(isOpen) => !isOpen && setState("idle")}
    >
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Remove member
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove Jonas Weber?</AlertDialogTitle>
          <AlertDialogDescription>
            He loses access to Harbor & Pine and stops getting alerts. You can
            invite him again.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {state === "error" ? (
          <Alert variant="danger">
            <AlertTitle>Couldn't remove Jonas Weber</AlertTitle>
            <AlertDescription>
              He is on call until Monday. Hand over his shift first.
            </AlertDescription>
          </Alert>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={state === "pending"}>
            Cancel
          </AlertDialogCancel>
          <ActionButton
            variant="destructive"
            state={state}
            pendingLabel="Removing"
            successLabel="Removed"
            errorLabel="Not removed"
            onClick={confirm}
          >
            Remove member
          </ActionButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
