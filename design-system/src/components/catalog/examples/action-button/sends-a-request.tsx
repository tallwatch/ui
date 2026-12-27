"use client";

import {
  ActionButton,
  type ActionState,
} from "@tallwatch/ui/primitives/action-button";
import { useState } from "react";

// Stands in for your own request.
const sendTestAlert = () => new Promise((done) => setTimeout(done, 1200));

export default function SendTestAlert() {
  const [state, setState] = useState<ActionState>("idle");

  async function send() {
    setState("pending");
    await sendTestAlert();
    setState("success");
  }

  return (
    <ActionButton
      variant="outline"
      state={state}
      pendingLabel="Sending"
      successLabel="Alert sent"
      errorLabel="Not sent"
      onClick={send}
    >
      Send test alert
    </ActionButton>
  );
}
