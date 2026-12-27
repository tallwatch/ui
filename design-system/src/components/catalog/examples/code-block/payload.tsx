"use client";

import { CodeView } from "@tallwatch/ui/primitives/code-block";

const PAYLOAD = {
  event: "incident.opened",
  monitor: { name: "Storefront", url: "https://www.harborpine.example" },
  incident: {
    opened_at: "2026-12-09T14:02:31Z",
    failing_regions: ["fra1", "iad1", "hil1", "sgp1"],
  },
  notified: ["alex@harborpine.example", "priya@harborpine.example"],
};

export default function WebhookPayload() {
  return (
    <CodeView
      code={JSON.stringify(PAYLOAD, null, 2)}
      title="Webhook payload"
      language="json"
      maxHeight="sm"
    />
  );
}
