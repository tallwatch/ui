"use client";

import { useHighlightedCode } from "@tallwatch/ui/hooks/use-highlighted-code";
import { Button } from "@tallwatch/ui/primitives/button";
import { CodeBlockContent, CodeBlockLine } from "@tallwatch/ui/primitives/code-block";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { useState } from "react";
import { consumerImports } from "./install";

const FOLDED = 3;

/** The code of a demo. `folded` shows the first lines until someone asks for the rest. */
export function ExampleCode({ code: source, folded = false }: { code: string; folded?: boolean }) {
  const code = consumerImports(source);
  const lines = useHighlightedCode(code, "tsx");
  const [open, setOpen] = useState(!folded);
  return (
    <div className="relative flex max-h-120 min-w-0 flex-col">
      <CodeBlockContent lineNumbers>
        {(open ? lines : lines.slice(0, FOLDED)).map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
      {open ? (
        // Takes the focus of View code, which is gone once pressed.
        <div className="absolute top-2 right-2">
          <CopyButton value={code} variant="outline" size="icon-xs" aria-label="Copy code" autoFocus={folded} />
        </div>
      ) : (
        <div className="absolute inset-px flex items-center justify-center rounded-md bg-linear-to-t from-card to-card/20">
          <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
            View code
          </Button>
        </div>
      )}
    </div>
  );
}
