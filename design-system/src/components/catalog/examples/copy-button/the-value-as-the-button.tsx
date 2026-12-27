"use client";

import { CopyButton } from "@tallwatch/ui/primitives/copy-button";

const WEBHOOK =
  "https://hooks.harborpine.example/alerts/9f2c4e7a-1d3b-4c6e-8f0a-2b4d6c8e";

export default function CopyValues() {
  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-3">
      <CopyButton value="harbor-pine" layout="value" />
      <CopyButton value={WEBHOOK} layout="value" />
    </div>
  );
}
