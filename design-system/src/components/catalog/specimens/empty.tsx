"use client";

import { Bell, CircleAlert, Search } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { ServiceLogo, type ServiceLogoName } from "@tallwatch/ui/icons/service-logo";
import { ActionButton } from "@tallwatch/ui/primitives/action-button";
import { Button } from "@tallwatch/ui/primitives/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyWall,
} from "@tallwatch/ui/primitives/empty";
import type { ComponentProps, ReactNode } from "react";
import { SpecimenSection } from "../specimen-layout";

const SERVICES: ServiceLogoName[] = [
  ...(["mysql", "python", "nginx", "postgres", "cloudflare", "redis", "php"] as const),
  ...(["rabbitmq", "node", "docker", "mongodb", "next", "grafana"] as const),
];

const FIRST_USE_CODE = `import {
  Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, EmptyWall,
} from "@tallwatch/ui/primitives/empty";

<Empty>
  <EmptyWall icons={services.map((name) => <ServiceLogo key={name} name={name} size="lg" />)} />
  <EmptyHeader>
    <EmptyTitle>No monitors yet</EmptyTitle>
    <EmptyDescription>Watch a website, port, DNS record or cron job.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>New monitor</Button></EmptyContent>
</Empty>`;

const FILTER_CODE = `<Empty>
  <EmptyHeader>
    <EmptyMedia><Icon icon={Search} /></EmptyMedia>
    <EmptyTitle>No monitors match</EmptyTitle>
    <EmptyDescription>Try another status, or clear the search.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button variant="outline" size="sm" onClick={clear}>Clear filters</Button></EmptyContent>
</Empty>`;

const FAILED_CODE = `<Empty role="status" size="sm">
  <EmptyHeader>
    <EmptyMedia><Icon icon={CircleAlert} /></EmptyMedia>
    <EmptyTitle>Couldn't load monitors</EmptyTitle>
    <EmptyDescription>Check your connection and try again.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <ActionButton
      variant="outline"
      size="sm"
      state={isFetching ? "pending" : "idle"}
      pendingLabel="Retrying"
      successLabel="Loaded"
      errorLabel="Try again"
      onClick={() => refetch()}
    >
      Retry
    </ActionButton>
  </EmptyContent>
</Empty>`;

const SMALL_CODE = `<Empty size="sm">
  <EmptyHeader>
    <EmptyMedia><Icon icon={Bell} /></EmptyMedia>
    <EmptyTitle>All quiet</EmptyTitle>
    <EmptyDescription>An incident opens when most regions agree a monitor is down.</EmptyDescription>
  </EmptyHeader>
</Empty>`;

function Sample({
  icon,
  title,
  description,
  children,
  ...props
}: { icon?: typeof Bell; title: string; description: string; children?: ReactNode } & Pick<
  ComponentProps<typeof Empty>,
  "size" | "role"
>) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <Empty {...props}>
        {icon ? null : <EmptyWall icons={SERVICES.map((name) => <ServiceLogo key={name} name={name} size="lg" />)} />}
        <EmptyHeader>
          {icon ? (
            <EmptyMedia>
              <Icon icon={icon} />
            </EmptyMedia>
          ) : null}
          <EmptyTitle>{title}</EmptyTitle>
          <EmptyDescription>{description}</EmptyDescription>
        </EmptyHeader>
        {children ? <EmptyContent>{children}</EmptyContent> : null}
      </Empty>
    </div>
  );
}

export default function EmptySpecimen() {
  return (
    <>
      <SpecimenSection title="First visit" note="A page with nothing in it yet opens with a wall of 13 icons, seven over six. They show what belongs there, and the button adds the first one." align="stretch" code={FIRST_USE_CODE}>
        <Sample title="No monitors yet" description="Watch a website, port, DNS record or cron job.">
          <Button>New monitor</Button>
        </Sample>
      </SpecimenSection>
      <SpecimenSection title="Nothing matches" note="One icon, and the way out is to clear the filters, not to add something." align="stretch" code={FILTER_CODE}>
        <Sample icon={Search} title="No monitors match" description="Try another status, or clear the search.">
          <Button variant="outline" size="sm">
            Clear filters
          </Button>
        </Sample>
      </SpecimenSection>
      <SpecimenSection title="Couldn't load" note="It fills the same space the list would have filled." align="stretch" code={FAILED_CODE}>
        <Sample role="status" size="sm" icon={CircleAlert} title="Couldn't load monitors" description="Check your connection and try again.">
          <ActionButton variant="outline" size="sm" state="idle" pendingLabel="Retrying" successLabel="Loaded" errorLabel="Try again">
            Retry
          </ActionButton>
        </Sample>
      </SpecimenSection>
      <SpecimenSection title="Small" note="For table bodies, charts and side panels. Good news needs no button." align="stretch" code={SMALL_CODE}>
        <Sample size="sm" icon={Bell} title="All quiet" description="An incident opens when most regions agree a monitor is down." />
      </SpecimenSection>
    </>
  );
}
