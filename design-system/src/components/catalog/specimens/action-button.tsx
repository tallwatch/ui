"use client";

import { ActionButton, type ActionState } from "@tallwatch/ui/primitives/action-button";
import { InlineCode } from "@tallwatch/ui/primitives/code-block";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const LABELS = { pendingLabel: "Sending test", successLabel: "Test sent", errorLabel: "Test failed" };

const RESULT_CODE = `import { ActionButton } from "@tallwatch/ui/primitives/action-button";

<ActionButton
  variant="outline"
  state={test.status}
  onClick={() => test.mutate()}
  pendingLabel="Sending test"
  successLabel="Test sent"
  errorLabel="Test failed"
>
  Send test
</ActionButton>`;

const PENDING_CODE = `<ActionButton variant="outline" state="pending" {...labels}>Send test</ActionButton>`;

function Simulated({ outcome }: { outcome: "success" | "error" }) {
  const [state, setState] = useState<ActionState>("idle");
  const run = () => {
    setState("pending");
    setTimeout(() => setState(outcome), 900);
  };
  return (
    <ActionButton variant="outline" state={state} onClick={run} {...LABELS}>
      Send test
    </ActionButton>
  );
}

export default function ActionButtonSpecimen() {
  return (
    <>
      <SpecimenSection
        title="Success and failure"
        note={
          <>
            Press both: the first works and the second fails. Pass the request&apos;s <InlineCode>status</InlineCode> as the
            state. Every Button style and size works here too.
          </>
        }
        code={RESULT_CODE}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Simulated outcome="success" />
          <Simulated outcome="error" />
        </div>
      </SpecimenSection>
      <SpecimenSection title="Pending" note="What people see while the request runs." code={PENDING_CODE}>
        <ActionButton variant="outline" state="pending" {...LABELS}>
          Send test
        </ActionButton>
      </SpecimenSection>
    </>
  );
}
