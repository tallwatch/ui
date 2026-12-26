"use client";

import { CodeBlockContent, CodeBlockLine } from "@tallwatch/ui/primitives/code-block";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { Panel } from "@tallwatch/ui/primitives/panel";

// One shell line with its copy button, the same tray the specimens use for code.
export function InstallCommand({ command }: { command: string }) {
  return (
    <Panel>
      <div className="relative flex min-w-0 flex-col">
        <CodeBlockContent>
          <CodeBlockLine>{command}</CodeBlockLine>
        </CodeBlockContent>
        <div className="absolute top-2 right-2">
          <CopyButton value={command} variant="outline" size="icon-xs" aria-label="Copy command" />
        </div>
      </div>
    </Panel>
  );
}
