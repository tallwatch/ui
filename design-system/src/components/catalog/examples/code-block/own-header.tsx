"use client";

import { Terminal } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@tallwatch/ui/primitives/code-block";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { useState } from "react";

const COMMANDS = {
  Linux: "curl -fsSL https://get.harborpine.example/agent.sh | sudo sh",
  Windows: "irm https://get.harborpine.example/agent.ps1 | iex",
};

export default function InstallAgent() {
  const [system, setSystem] = useState<keyof typeof COMMANDS>("Linux");
  const other = system === "Linux" ? "Windows" : "Linux";

  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>
          <Icon icon={Terminal} />
          Install on {system}
        </CodeBlockTitle>
        <CodeBlockActions>
          <Button variant="ghost" size="xs" onClick={() => setSystem(other)}>
            Show {other}
          </Button>
          <CopyButton
            value={COMMANDS[system]}
            variant="ghost"
            size="icon-xs"
            aria-label="Copy command"
          />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{COMMANDS[system]}</CodeBlockContent>
    </CodeBlock>
  );
}
