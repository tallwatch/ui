"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { toast } from "sonner";
import { SpecimenSection } from "../specimen-layout";

const CODE = `import { toast } from "sonner";

toast.success("Grant revoked", { description: "The organization is back on Free." });
toast.error("Couldn't revoke grant", { description: message });
toast.warning("Monitor limit reached on the Free plan. Upgrade to Pro for more.", {
  action: { label: "Upgrade to Pro", onClick: () => appNavigate("/upgrade?plan=pro") },
});`;

const FIRE = [
  { label: "Success", run: () => toast.success("Profile updated") },
  {
    label: "With description",
    run: () => toast.success("Grant revoked", { description: "The organization is back on Free." }),
  },
  {
    label: "Error",
    run: () => toast.error("Couldn't revoke grant", { description: "Try again in a moment." }),
  },
  {
    label: "Warning with action",
    run: () =>
      toast.warning("Monitor limit reached on the Free plan. Upgrade to Pro for more.", {
        action: { label: "Upgrade to Pro", onClick: () => {} },
      }),
  },
];

export default function ToastsSpecimen() {
  return (
    <SpecimenSection code={CODE} title="Types" note="Press a button to send a real toast.">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {FIRE.map((f) => (
          <Button key={f.label} variant="outline" size="sm" onClick={f.run}>
            {f.label}
          </Button>
        ))}
      </div>
    </SpecimenSection>
  );
}
