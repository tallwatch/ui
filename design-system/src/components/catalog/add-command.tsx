"use client";

import { useHighlightedCode } from "@tallwatch/ui/hooks/use-highlighted-code";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
} from "@tallwatch/ui/primitives/code-block";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { SegmentedControl } from "@tallwatch/ui/primitives/toggle-group";
import { useEffect, useState } from "react";
import type { addCommands } from "./install";
import { PackageManagerIcon } from "./package-manager-icon";

type Commands = ReturnType<typeof addCommands>;
type Manager = keyof Commands;

const KEY = "package-manager";

/** The add command, for the package manager someone picked last, on this page or another. */
export function AddCommand({ commands }: { commands: Commands }) {
  const managers = Object.keys(commands) as Manager[];
  const [manager, setManager] = useState<Manager>("npm");
  const [line] = useHighlightedCode(commands[manager], "bash");
  useEffect(() => {
    const saved = localStorage.getItem(KEY) as Manager | null;
    if (saved && saved in commands) setManager(saved);
  }, [commands]);
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <div className="-ms-3 *:inset-shadow-none">
          <SegmentedControl
            size="sm"
            aria-label="Package manager"
            options={managers.map((value) => ({
              value,
              label: (
                <>
                  <PackageManagerIcon name={value} />
                  {value}
                </>
              ),
            }))}
            value={manager}
            onValueChange={(next) => {
              setManager(next);
              localStorage.setItem(KEY, next);
            }}
          />
        </div>
        <CodeBlockActions>
          <CopyButton value={commands[manager]} variant="ghost" size="icon-xs" aria-label="Copy command" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>
        <CodeBlockLine>{line}</CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
  );
}
