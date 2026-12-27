"use client";

import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { Playground } from "../playground";

const CONTROLS = {
  layout: ["action", "value"],
  variant: ["outline", "secondary", "ghost"],
  size: ["sm", "xs", "default"],
} as const;

const code = (props: string, { layout }: { layout: "action" | "value" }) => {
  const open = `<CopyButton value={hostName}${props}`;
  return `import { CopyButton } from "@tallwatch/ui/primitives/copy-button";

${layout === "value" ? `${open} />` : `${open}>\n  Copy host name\n</CopyButton>`}`;
};

export default function CopyButtonPlayground() {
  return (
    // The default variant depends on the layout, so the code always names it.
    <Playground controls={CONTROLS} defaults={{ layout: "action", size: "sm" }} code={code}>
      {(props) => (
        <div className="flex w-full max-w-xs justify-center">
          <CopyButton value="status.harborpine.example" {...props}>
            Copy host name
          </CopyButton>
        </div>
      )}
    </Playground>
  );
}
