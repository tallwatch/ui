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
  CodeView,
  InlineCode,
} from "@tallwatch/ui/primitives/code-block";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf } from "./fixtures";

const SIZES = keysOf<NonNullable<ComponentProps<typeof CodeView>["size"]>>({ default: true, sm: true });

const JSON_BODY = `{
  "event": "incident.opened",
  "monitor": {
    "name": "Storefront",
    "url": "https://www.harborpine.example"
  },
  "incident": {
    "status": "open",
    "opened_at": "2026-12-09T14:02:31Z",
    "failing_regions": ["fra1", "iad1", "hil1", "sgp1"]
  }
}`;
const INSTALL = "curl -fsSL https://api.tallwatch.com/agent/install.sh | sudo sh -s -- $SERVER_TOKEN";
const LONG_LINE = "https://api.tallwatch.com/api/v1/heartbeats/9f2c4e7a-1d3b-4c6e-8f0a-2b4d6c8e1f3a";
const LONG_BODY = JSON.stringify(
  ["linen-apron", "oak-stool", "wool-throw", "brass-hook", "pine-shelf", "cotton-tea-towel"].map((slug, i) => ({
    slug,
    price: [38, 145, 89, 12.5, 64, 9][i],
    in_stock: slug !== "wool-throw",
  })),
  null,
  2,
);

const WRAP_CODE = `<CodeView code={url} title="Wrapped" language="text" wrap />
<CodeView code={url} title="Scrolls" language="text" />`;

const HEIGHT_CODE = `<CodeView code={response} title="Response body" language="json" size="sm" maxHeight="sm" />
<CodeView code="" title="Response body" language="text" size="sm" copyable={false} />`;

const PARTS_CODE = `<CodeBlock>
  <CodeBlockHeader>
    <CodeBlockTitle>
      <Icon icon={Terminal} />
      Install the agent
    </CodeBlockTitle>
    <CodeBlockActions>
      <Button variant="ghost" size="xs">Windows</Button>
      <CopyButton value={command} variant="ghost" size="icon-xs" aria-label="Copy" />
    </CodeBlockActions>
  </CodeBlockHeader>
  <CodeBlockContent>{command}</CodeBlockContent>
</CodeBlock>`;

const ERROR_CODE = `<CodeView code={error} title="Error" language="text" variant="destructive" size="sm" />`;

const INLINE_CODE = `<p>Send the key in the <InlineCode>Authorization</InlineCode> header.</p>`;

export default function CodeBlockSpecimen() {
  return (
    <>
      <Playground
        controls={{ size: SIZES, lineNumbers: [false, true], title: [true, false] }}
        code={(_, { size, lineNumbers, title }) => `import { CodeView } from "@tallwatch/ui/primitives/code-block";

<CodeView
  code={JSON.stringify(payload, null, 2)}
  language="json"${title ? '\n  title="payload.json"' : ""}${size === "default" ? "" : `\n  size="${size}"`}${lineNumbers ? "\n  lineNumbers" : ""}
/>`}
      >
        {({ title, ...props }) => (
          <div className="w-full">
            <CodeView code={JSON_BODY} language="json" title={title ? "payload.json" : undefined} {...props} />
          </div>
        )}
      </Playground>
      <SpecimenSection title="Long lines" note="Wrap a value people must read whole. Let code scroll, so its lines stay intact." code={WRAP_CODE}>
        <div className="flex w-full max-w-md flex-col gap-3">
          <CodeView code={LONG_LINE} title="Wrapped" language="text" wrap />
          <CodeView code={LONG_LINE} title="Scrolls" language="text" />
        </div>
      </SpecimenSection>
      <SpecimenSection title="Long and empty bodies" note="An empty body has nothing to copy, so its copy button is off." align="stretch" code={HEIGHT_CODE}>
        <CodeView code={LONG_BODY} title="Response body" language="json" size="sm" maxHeight="sm" />
        <CodeView code="" title="Response body" language="text" size="sm" copyable={false} />
      </SpecimenSection>
      <SpecimenSection title="Your own header" note="Build it from its parts when the header needs an icon or a second action." align="stretch" code={PARTS_CODE}>
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>
              <Icon icon={Terminal} />
              Install the agent
            </CodeBlockTitle>
            <CodeBlockActions>
              <Button variant="ghost" size="xs">Windows</Button>
              <CopyButton value={INSTALL} variant="ghost" size="icon-xs" aria-label="Copy" />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>{INSTALL}</CodeBlockContent>
        </CodeBlock>
      </SpecimenSection>
      <SpecimenSection title="An error" note="What a failed call said, under the line that says it failed." align="stretch" code={ERROR_CODE}>
        <CodeView code="connect ECONNREFUSED 10.0.0.12:443" title="Error" language="text" variant="destructive" size="sm" />
      </SpecimenSection>
      <SpecimenSection title="Inline code" note="For a name or a value inside a sentence." code={INLINE_CODE}>
        <p className="text-sm">
          Send the key in the <InlineCode>Authorization</InlineCode> header.
        </p>
      </SpecimenSection>
    </>
  );
}
