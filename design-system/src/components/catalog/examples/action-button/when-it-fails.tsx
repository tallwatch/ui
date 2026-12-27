"use client";

import {
  ActionButton,
  type ActionState,
} from "@tallwatch/ui/primitives/action-button";
import { useState } from "react";
import { toast } from "sonner";

// Stands in for a request that always times out.
const runCheck = () =>
  new Promise((_, fail) => {
    setTimeout(() => fail(new Error("No answer in 10 seconds.")), 1200);
  });

export default function RunCheck() {
  const [state, setState] = useState<ActionState>("idle");

  async function run() {
    setState("pending");
    try {
      await runCheck();
      setState("success");
    } catch (error) {
      setState("error");
      toast.error("Couldn't check Storefront", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  }

  return (
    <ActionButton
      variant="outline"
      state={state}
      pendingLabel="Checking"
      successLabel="Storefront is up"
      errorLabel="Check failed"
      onClick={run}
    >
      Run check
    </ActionButton>
  );
}
