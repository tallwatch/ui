"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { useState } from "react";

export default function InviteLink() {
  const [link, setLink] = useState("");

  function create() {
    const code = Math.random().toString(36).slice(2, 10);
    setLink(`https://harborpine.example/join/${code}`);
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button variant="secondary" size="sm" onClick={create}>
        {link ? "Create a new link" : "Create invite link"}
      </Button>
      <CopyButton value={link} disabled={!link}>
        Copy link
      </CopyButton>
    </div>
  );
}
