"use client";

import { InlineCode } from "@tallwatch/ui/primitives/code-block";
import { SpecimenSection } from "./specimen-layout";

const ROLES = [
  {
    name: "Page title",
    spec: "text-xl font-semibold tracking-tight",
    className: "text-xl font-semibold tracking-tight",
    sample: "Monitors",
  },
  {
    name: "Heading",
    spec: "text-base font-semibold",
    className: "text-base font-semibold",
    sample: "Needs a response",
  },
  {
    name: "Body",
    spec: "text-sm",
    className: "text-sm max-w-prose",
    sample:
      "An incident opens only when most regions agree a monitor is down in the same round of checks, so one bad network path wakes nobody at night.",
  },
  {
    name: "Label",
    spec: "text-sm font-medium",
    className: "text-sm font-medium",
    sample: "Response time",
  },
  {
    name: "Caption",
    spec: "text-xs",
    className: "text-xs text-muted-foreground",
    sample: "Last check 12s ago",
  },
] as const;

const TONES = [
  { name: "Foreground", className: "text-sm text-foreground" },
  { name: "Muted", className: "text-sm text-muted-foreground" },
] as const;

export function SpecimenTypeScale() {
  return (
    <SpecimenSection title="Type scale" note="Each size has one job. The classes are beside it." align="stretch">
      <div className="flex flex-col divide-y divide-border">
        {ROLES.map((role) => (
          <div key={role.name} className="grid grid-cols-aside-fr gap-4 py-4">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs text-foreground">{role.name}</span>
              <span className="text-xs text-muted-foreground">{role.spec}</span>
            </div>
            <span className={role.className}>{role.sample}</span>
          </div>
        ))}
        <div className="grid grid-cols-aside-fr gap-4 py-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-foreground">Inline code</span>
            <span className="text-xs text-muted-foreground">text-xs, Paper Mono</span>
          </div>
          <p className="text-sm">
            Send the token in the{" "}
            <InlineCode>Authorization</InlineCode>{" "}
            header.
          </p>
        </div>
        <div className="grid grid-cols-aside-fr gap-4 py-4">
          <span className="text-xs text-foreground">Tones</span>
          <div className="flex flex-col gap-1">
            {TONES.map((t) => (
              <span key={t.name} className={t.className}>
                {t.name}: checks run every 30 seconds from 6 regions.
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-aside-fr gap-4 py-4">
          <span className="text-xs text-foreground">Hierarchy</span>
          <div className="flex max-w-prose flex-col gap-1">
            <h3 className="text-base font-semibold">Storefront is down in 4 of 6 regions</h3>
            <p className="text-sm text-muted-foreground">
              Frankfurt, Ashburn, Hillsboro and Singapore timed out after 15 seconds. Alex
              Morgan is on call, got the alert at 14:04 and acknowledged it at 14:06.
            </p>
            <span className="text-xs text-muted-foreground">
              Opened at 14:02, last check 4s ago
            </span>
          </div>
        </div>
      </div>
    </SpecimenSection>
  );
}
