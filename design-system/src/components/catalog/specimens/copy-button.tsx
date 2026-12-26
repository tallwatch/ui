"use client";

import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { SpecimenSection } from "../specimen-layout";

const HOST = "_tallwatch.status.harborpine.example";

const ACTION_CODE = `import { CopyButton } from "@tallwatch/ui/primitives/copy-button";

<CopyButton value={prompt}>Copy prompt</CopyButton>
<CopyButton value={prompt} variant="secondary">Copy prompt</CopyButton>
<CopyButton value={host} variant="ghost" aria-label="Copy host name" />`;

const VALUE_CODE = `<CopyButton value={workspace.slug} layout="value" />
<CopyButton value={apiKey.key} layout="value" fullWidth />
<CopyButton value={heartbeatUrl} layout="value" fullWidth />`;

export default function CopyButtonSpecimen() {
  return (
    <>
      <SpecimenSection title="Copy action" note="Press one: it shows whether the copy worked, then goes back to its label." code={ACTION_CODE}>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <CopyButton value="Set up Tallwatch MCP">Copy prompt</CopyButton>
          <CopyButton value="Set up Tallwatch MCP" variant="secondary">
            Copy prompt
          </CopyButton>
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span className="break-all">{HOST}</span>
            <CopyButton value={HOST} variant="ghost" aria-label="Copy host name" />
          </span>
        </div>
      </SpecimenSection>
      <SpecimenSection title="The value as the button" note="A long value is cut short on screen and still copied whole." code={VALUE_CODE}>
        <div className="flex w-full max-w-sm flex-col gap-3">
          <div>
            <CopyButton value="harborpine" layout="value" />
          </div>
          <CopyButton value="tw_live_example_key" layout="value" fullWidth />
          <CopyButton value="https://api.tallwatch.com/api/v1/heartbeats/9f2c4e7a-1d3b-4c6e-8f0a-2b4d6c8e1f3a" layout="value" fullWidth />
        </div>
      </SpecimenSection>
    </>
  );
}
