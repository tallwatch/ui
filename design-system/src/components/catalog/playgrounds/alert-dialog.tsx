"use client";

import { Alert, AlertTitle } from "@tallwatch/ui/primitives/alert";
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
import { Playground } from "../playground";

const CONTROLS = {
  variant: ["destructive", "default"],
  Alert: [false, true],
} as const;

const DIALOGS = {
  destructive: {
    trigger: "destructive",
    action: "Delete monitor",
    title: "Delete this monitor?",
    description: "Its history is deleted too. This can't be undone.",
    error: "Couldn't delete the monitor",
    done: "Monitor deleted",
  },
  default: {
    trigger: "outline",
    action: "Resolve incident",
    title: "Resolve this incident?",
    description: "This closes it for everyone and stops its alerts.",
    error: "Couldn't resolve the incident",
    done: "Incident resolved",
  },
} as const;

type Values = { variant: keyof typeof DIALOGS; Alert: boolean };

function code(props: string, values: Values) {
  const { trigger, action, title, description, error } = DIALOGS[values.variant];
  const alert = `
    <Alert variant="danger">
      <AlertTitle>${error}</AlertTitle>
    </Alert>`;
  return `${values.Alert ? 'import { Alert, AlertTitle } from "@tallwatch/ui/primitives/alert";\n' : ""}import {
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

const [open, setOpen] = useState(false);

<AlertDialog open={open} onOpenChange={setOpen}>
  <AlertDialogTrigger render={<Button variant="${trigger}" />}>
    ${action}
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>${title}</AlertDialogTitle>
      <AlertDialogDescription>
        ${description}
      </AlertDialogDescription>
    </AlertDialogHeader>${values.Alert ? alert : ""}
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <Button${props} onClick={() => setOpen(false)}>
        ${action}
      </Button>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`;
}

export default function AlertDialogPlayground() {
  const [open, setOpen] = useState(false);
  return (
    <Playground
      controls={CONTROLS}
      code={(_, values) => code(values.variant === "default" ? "" : ' variant="destructive"', values)}
    >
      {({ variant, Alert: failed }) => {
        const { trigger, action, title, description, error, done } = DIALOGS[variant];
        const confirm = () => {
          setOpen(false);
          toast.success(done);
        };
        return (
          <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger render={<Button variant={trigger} />}>{action}</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{title}</AlertDialogTitle>
                <AlertDialogDescription>{description}</AlertDialogDescription>
              </AlertDialogHeader>
              {failed ? (
                <Alert variant="danger">
                  <AlertTitle>{error}</AlertTitle>
                </Alert>
              ) : null}
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <Button variant={variant} onClick={confirm}>
                  {action}
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        );
      }}
    </Playground>
  );
}
