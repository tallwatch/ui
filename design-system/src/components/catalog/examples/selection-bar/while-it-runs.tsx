"use client";

import { Check, Trash2 } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  ActionButton,
  type ActionState,
} from "@tallwatch/ui/primitives/action-button";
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
import { SelectionBar } from "@tallwatch/ui/primitives/selection-bar";
import { useState } from "react";

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const smLabel = (text: string) => (
  <span className="sr-only sm:not-sr-only">{text}</span>
);

export default function BusySelection() {
  const [count, setCount] = useState(0);
  const [state, setState] = useState<ActionState>("idle");
  const busy = state === "pending";

  const acknowledge = async () => {
    setState("pending");
    await wait(2000);
    setState("idle");
    setCount(0);
  };

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setCount(3)}>
        Select 3 incidents
      </Button>
      {count > 0 ? (
        <SelectionBar
          label="Bulk incident actions"
          count={count}
          totalCount={12}
          allSelected={count === 12}
          onSelectAll={() => setCount(12)}
          onClear={() => setCount(0)}
          busy={busy}
        >
          <ActionButton
            variant="outline"
            size="sm"
            aria-label="Acknowledge"
            state={state}
            pendingLabel={smLabel("Acknowledging")}
            successLabel={smLabel("Acknowledged")}
            errorLabel={smLabel("Try again")}
            onClick={acknowledge}
          >
            <Icon icon={Check} />
            <span className="hidden sm:inline">Acknowledge</span>
          </ActionButton>
          <AlertDialog>
            <AlertDialogTrigger
              render={
                <Button
                  variant="destructive"
                  size="sm"
                  aria-label="Delete"
                  disabled={busy}
                >
                  <Icon icon={Trash2} />
                  <span className="hidden sm:inline">Delete</span>
                </Button>
              }
            />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete {count} incidents?</AlertDialogTitle>
                <AlertDialogDescription>
                  Their notes go too. You cannot undo this.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <Button variant="destructive" onClick={() => setCount(0)}>
                  Delete incidents
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </SelectionBar>
      ) : null}
    </>
  );
}
