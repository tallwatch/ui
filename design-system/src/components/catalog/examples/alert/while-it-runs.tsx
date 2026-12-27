"use client";

import { Alert, AlertTitle } from "@tallwatch/ui/primitives/alert";
import { Spinner } from "@tallwatch/ui/primitives/spinner";

export default function CheckingDns() {
  return (
    <Alert role="status">
      <Spinner />
      <AlertTitle>Checking the DNS records</AlertTitle>
    </Alert>
  );
}
