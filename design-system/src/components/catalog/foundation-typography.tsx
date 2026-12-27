import { InlineCode } from "@tallwatch/ui/primitives/code-block";
import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import type { ComponentProps, ReactNode } from "react";

const ROLES = [
  { name: "Page title", className: "text-xl font-semibold tracking-tight", sample: "Monitors" },
  { name: "Heading", className: "text-base font-semibold", sample: "Needs a response" },
  {
    name: "Body",
    className: "text-sm",
    sample:
      "An incident opens only when most regions agree a monitor is down in the same round of checks, so one bad network path wakes nobody at night.",
  },
  { name: "Label", className: "text-sm font-medium", sample: "Response time" },
  { name: "Caption", className: "text-xs text-muted-foreground", sample: "Last check 12s ago" },
] as const;

const TIMES = ["1,204 ms", "311 ms", "98 ms"] as const;

export function TypeScale() {
  return (
    <Demo padding="none">
      <div className="flex flex-col divide-y divide-border">
        {ROLES.map((role) => (
          <Row key={role.name} name={role.name} spec={role.className}>
            <p className={role.className}>{role.sample}</p>
          </Row>
        ))}
      </div>
    </Demo>
  );
}

export function TypeTogether() {
  return (
    <Demo>
      <div className="flex max-w-prose flex-col gap-1">
        <p className="text-base font-semibold">Storefront is down in 4 of 6 regions</p>
        <p className="text-sm text-muted-foreground">
          Frankfurt, Ashburn, Hillsboro and Singapore timed out after 15 seconds. Alex Morgan is on call, got the
          alert at 14:04 and acknowledged it at 14:06.
        </p>
        <span className="text-xs text-muted-foreground">Opened at 14:02, last check 4s ago</span>
      </div>
    </Demo>
  );
}

export function TypeNumbers() {
  return (
    <Demo>
      <div className="flex gap-12">
        <NumberColumn title="With tabular-nums" className="tabular-nums" />
        <NumberColumn title="Without" className="proportional-nums" />
      </div>
    </Demo>
  );
}

export function TypeFonts() {
  return (
    <Demo padding="none">
      <div className="flex flex-col divide-y divide-border">
        <Row name="Geist" spec="font-sans">
          <span className="text-sm">Checks run every 30 seconds from 6 regions.</span>
        </Row>
        <Row name="Paper Mono" spec="font-mono">
          <span className="text-sm">
            Send the token in the <InlineCode>Authorization</InlineCode> header.
          </span>
        </Row>
      </div>
    </Demo>
  );
}

function Demo({ padding, children }: Pick<ComponentProps<typeof PanelContent>, "padding" | "children">) {
  return (
    <div className="not-typeset mt-4">
      <Panel>
        <PanelContent padding={padding}>{children}</PanelContent>
      </Panel>
    </div>
  );
}

function Row({ name, spec, children }: { name: string; spec: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 px-4 py-3">
      <div className="flex w-35 shrink-0 flex-col gap-0.5">
        <span className="text-xs text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{spec}</span>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function NumberColumn({ title, className }: { title: string; className: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-muted-foreground">{title}</span>
      {TIMES.map((time) => (
        <span key={time} className={`text-end text-sm ${className}`}>
          {time}
        </span>
      ))}
    </div>
  );
}
