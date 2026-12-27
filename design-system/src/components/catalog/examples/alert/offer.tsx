"use client";

import { Bell } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@tallwatch/ui/primitives/alert";
import { Button } from "@tallwatch/ui/primitives/button";
import { useState } from "react";

export default function SlackOffer() {
  const [answer, setAnswer] = useState<"dismissed" | "connected">();

  if (answer) {
    return (
      <Button
        autoFocus
        variant="ghost"
        size="sm"
        onClick={() => setAnswer(undefined)}
      >
        {answer === "connected" ? "Disconnect Slack" : "Show the offer again"}
      </Button>
    );
  }
  return (
    <Alert role="status">
      <Icon icon={Bell} />
      <AlertTitle>Get alerts in Slack</AlertTitle>
      <AlertDescription>Acknowledge outages from the alert.</AlertDescription>
      <AlertAction>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setAnswer("dismissed")}
        >
          Dismiss
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setAnswer("connected")}
        >
          Connect Slack
        </Button>
      </AlertAction>
    </Alert>
  );
}
