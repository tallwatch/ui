"use client";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@tallwatch/ui/primitives/alert";
import { Spinner } from "@tallwatch/ui/primitives/spinner";

export default function TestRunning() {
  return (
    <div className="w-full max-w-sm">
      <Alert role="status">
        <Spinner />
        <AlertTitle>Checking Storefront</AlertTitle>
        <AlertDescription>This takes up to 10 seconds.</AlertDescription>
      </Alert>
    </div>
  );
}
