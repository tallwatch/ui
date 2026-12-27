"use client";

import { InlineCode } from "@tallwatch/ui/primitives/code-block";

export default function SendTheKey() {
  return (
    <p className="max-w-sm text-sm">
      Send the key in the <InlineCode>Authorization</InlineCode> header, after
      the word <InlineCode>Bearer</InlineCode>.
    </p>
  );
}
