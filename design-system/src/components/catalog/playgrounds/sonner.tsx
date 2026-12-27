"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { toast } from "sonner";
import { Playground } from "../playground";

const wait = () => new Promise((resolve) => setTimeout(resolve, 2000));

const KINDS = {
  default: ["toast", "Link copied"],
  success: ["toast.success", "Channel saved"],
  info: ["toast.info", "Maintenance starts in 10 minutes"],
  warning: ["toast.warning", "3 of 5 monitors imported"],
  error: ["toast.error", "Couldn't save channel"],
  promise: ["toast.promise", "Report sent"],
} as const;

const CONTROLS = {
  kind: ["success", "default", "info", "warning", "error", "promise"],
  position: ["bottom-right", "bottom-center", "bottom-left", "top-right", "top-center", "top-left"],
} as const;

type Kind = (typeof CONTROLS.kind)[number];
type Position = (typeof CONTROLS.position)[number];

function show(kind: Kind, picked: Position) {
  const title = KINDS[kind][1];
  // Sonner stacks a toast that names the default position apart from those that don't, one over the other.
  const position = picked === "bottom-right" ? undefined : picked;
  if (kind === "promise") {
    toast.promise(wait, { loading: "Sending report", success: title, error: "Couldn't send report", position });
  } else if (kind === "default") toast(title, { position });
  else toast[kind](title, { position });
}

function codeFor(kind: Kind, position: Position) {
  const [call, title] = KINDS[kind];
  const place = position === "bottom-right" ? "" : `position: "${position}"`;
  if (kind !== "promise") return `${call}("${title}"${place && `, { ${place} }`});`;
  return `toast.promise(sendReport, {
  loading: "Sending report",
  success: "${title}",
  error: "Couldn't send report",${place && `\n  ${place},`}
});`;
}

export default function ToastPlayground() {
  return (
    <Playground
      controls={CONTROLS}
      code={(_, { kind, position }) => `import { toast } from "sonner";\n\n${codeFor(kind, position)}`}
    >
      {({ kind, position }) => (
        <Button variant="outline" onClick={() => show(kind, position)}>
          Show toast
        </Button>
      )}
    </Playground>
  );
}
