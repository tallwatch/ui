"use client";

import { ArrowUp } from "@tallwatch/ui/icons";
import { Badge, type DisplayState, STATE_LABEL } from "@tallwatch/ui/primitives/badge";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf, LONG_NAME } from "./fixtures";

type BadgeProps = ComponentProps<typeof Badge>;

const LABELS: Record<NonNullable<BadgeProps["variant"]>, string> = {
  ...STATE_LABEL,
  info: "Scheduled",
  success: "Sent",
  warning: "Expires in 14 days",
  danger: "Failed",
  default: "Owner",
  secondary: "Free",
  outline: "Read only",
};
const WEIGHTS = keysOf<NonNullable<BadgeProps["weight"]>>({ medium: true, normal: true });

const STATES_CODE = `<Badge variant={monitor.state}>{STATE_LABEL[monitor.state]}</Badge>`;

const ICON_CODE = `<Badge variant="success" icon={ArrowUp}>0.02%</Badge>
<Badge variant="success" icon={null}>Verified</Badge>`;

const LINK_CODE = `<Badge variant="down" render={<Link href={incidentsHref} />}>2 open incidents</Badge>
<Badge variant="secondary">{monitor.name}</Badge>`;

export default function BadgeSpecimen() {
  return (
    <>
      <Playground
        controls={{ variant: keysOf(LABELS), weight: WEIGHTS, loading: [false, true] }}
        defaults={{ weight: "medium" }}
        code={(props, { variant }) => `import { Badge, STATE_LABEL } from "@tallwatch/ui/primitives/badge";

<Badge${props}>${LABELS[variant]}</Badge>`}
      >
        {(props) => <Badge {...props}>{LABELS[props.variant]}</Badge>}
      </Playground>
      <SpecimenSection title="Monitor states" note="Take the label from the shared list, so a state has one name everywhere." code={STATES_CODE}>
        <div className="flex flex-wrap justify-center gap-3">
          {keysOf<DisplayState>(STATE_LABEL).map((state) => (
            <Badge key={state} variant={state}>
              {STATE_LABEL[state]}
            </Badge>
          ))}
        </div>
      </SpecimenSection>
      <SpecimenSection title="Your own icon, or none" note="A change in a number shows its direction instead of a check mark." code={ICON_CODE}>
        <div className="flex flex-wrap justify-center gap-3">
          <Badge variant="success" icon={ArrowUp}>0.02%</Badge>
          <Badge variant="success" icon={null}>Verified</Badge>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Link and long text" note="A badge can open what it counts. Text that does not fit ends in an ellipsis." code={LINK_CODE}>
        <div className="flex w-full max-w-60 flex-col items-center gap-3">
          <Badge variant="down" render={<a href="#incidents" />}>2 open incidents</Badge>
          <Badge variant="secondary">{LONG_NAME}</Badge>
        </div>
      </SpecimenSection>
    </>
  );
}
