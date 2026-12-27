"use client";

import { CopyButton } from "@tallwatch/ui/primitives/copy-button";

const HOST = "status.harborpine.example";

export default function HostName() {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <span className="break-all">{HOST}</span>
      <CopyButton
        value={HOST}
        variant="ghost"
        size="icon-xs"
        aria-label="Copy host name"
      />
    </div>
  );
}
