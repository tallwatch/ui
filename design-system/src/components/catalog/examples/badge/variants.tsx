"use client";

import { Badge } from "@tallwatch/ui/primitives/badge";

export default function BadgeVariants() {
  return (
    <div className="flex max-w-sm flex-wrap justify-center gap-3">
      <Badge>New</Badge>
      <Badge variant="secondary">6 regions</Badge>
      <Badge variant="outline">Production</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="warning">Expires in 14 days</Badge>
      <Badge variant="danger">Delivery failed</Badge>
      <Badge variant="info">Scheduled</Badge>
    </div>
  );
}
