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
import { useState } from "react";
import { toast } from "sonner";

// Stands in for your request.
const deleteMonitor = () =>
  new Promise((resolve) => setTimeout(resolve, 1500));

export default function DeleteMonitor() {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function confirm() {
    setDeleting(true);
    await deleteMonitor();
    setDeleting(false);
    setOpen(false);
    toast.success("Monitor deleted");
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => !deleting && setOpen(next)}
    >
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Delete monitor
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this monitor?</AlertDialogTitle>
          <AlertDialogDescription>
            Product search stops being checked, and its history and incidents
            are deleted. This can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <ActionButton
            variant="destructive"
            state={deleting ? "pending" : "idle"}
            pendingLabel="Deleting"
            successLabel="Deleted"
            errorLabel="Not deleted"
            onClick={confirm}
          >
            Delete monitor
          </ActionButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
