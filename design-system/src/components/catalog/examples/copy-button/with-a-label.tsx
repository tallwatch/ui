"use client";

import { CopyButton } from "@tallwatch/ui/primitives/copy-button";

const BADGE = `<a href="https://status.harborpine.example">
  <img src="https://status.harborpine.example/badge.svg" alt="Status" />
</a>`;

export default function CopyBadge() {
  return <CopyButton value={BADGE}>Copy badge HTML</CopyButton>;
}
