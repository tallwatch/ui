"use client";

import { Bell, Info } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@tallwatch/ui/primitives/alert";
import { Button } from "@tallwatch/ui/primitives/button";
import { Spinner } from "@tallwatch/ui/primitives/spinner";
import type { ComponentProps } from "react";
import { Playground } from "../playground";
import { SpecimenSection } from "../specimen-layout";
import { keysOf } from "./fixtures";

type Variant = NonNullable<ComponentProps<typeof Alert>["variant"]>;

const SAMPLES: Record<Variant, { title: string; text: string; action: string }> = {
  warning: { title: "#incidents is failing", text: "The last 3 alerts to this Slack channel failed.", action: "Send test" },
  danger: { title: "Renewal payment failed", text: "We could not charge your card for the latest Pro renewal.", action: "Update payment method" },
  info: { title: "In maintenance until 16:00", text: "Checks keep running. A new failure opens no incident until then.", action: "View window" },
  success: { title: "Domain verified", text: "status.harborpine.example now serves your page.", action: "Open page" },
  default: { title: "This monitor alerts no one", text: "Add a channel to hear about its next outage.", action: "Add channel" },
};

const OFFER_CODE = `<Alert role="status">
  <Icon icon={Bell} />
  <AlertTitle>Get alerts in Slack</AlertTitle>
  <AlertDescription>Acknowledge incidents from the alert without signing in.</AlertDescription>
  <AlertAction>
    <Button variant="ghost" size="sm" onClick={dismiss}>Dismiss</Button>
    <Button variant="outline" size="sm" onClick={connect}>Connect Slack</Button>
  </AlertAction>
</Alert>`;

const PROGRESS_CODE = `<Alert role="status">
  <Spinner />
  <AlertTitle>Loading DNS instructions</AlertTitle>
</Alert>`;

const LONG_CODE = `<Alert variant="warning">
  <AlertTitle>{title}</AlertTitle>
  <AlertDescription>
    <p>{explanation}</p>
    <p>Read <a href={docsUrl}>how channels fail</a>.</p>
  </AlertDescription>
</Alert>`;

export default function AlertSpecimen() {
  return (
    <>
      <Playground
        controls={{ variant: keysOf(SAMPLES) }}
        code={(props, { variant }) => {
          const { title, text, action } = SAMPLES[variant];
          return `import { Alert, AlertAction, AlertDescription, AlertTitle } from "@tallwatch/ui/primitives/alert";

<Alert${props}>
${variant === "default" ? "  <Icon icon={Info} />\n" : ""}  <AlertTitle>${title}</AlertTitle>
  <AlertDescription>${text}</AlertDescription>
  <AlertAction>
    <Button variant="outline" size="sm">${action}</Button>
  </AlertAction>
</Alert>`;
        }}
      >
        {({ variant }) => (
          <div className="w-full max-w-xl">
            <Alert variant={variant} role="status">
              {variant === "default" ? <Icon icon={Info} /> : null}
              <AlertTitle>{SAMPLES[variant].title}</AlertTitle>
              <AlertDescription>{SAMPLES[variant].text}</AlertDescription>
              <AlertAction>
                <Button variant="outline" size="sm">
                  {SAMPLES[variant].action}
                </Button>
              </AlertAction>
            </Alert>
          </div>
        )}
      </Playground>
      <SpecimenSection title="An offer people can dismiss" note="Keep it dismissed once someone closes it." code={OFFER_CODE}>
        <div className="w-full max-w-xl">
          <Alert role="status">
            <Icon icon={Bell} />
            <AlertTitle>Get alerts in Slack</AlertTitle>
            <AlertDescription>Acknowledge incidents from the alert without signing in.</AlertDescription>
            <AlertAction>
              <Button variant="ghost" size="sm">Dismiss</Button>
              <Button variant="outline" size="sm">Connect Slack</Button>
            </AlertAction>
          </Alert>
        </div>
      </SpecimenSection>
      <SpecimenSection title="While something runs" note="A spinner takes the place of the icon. The title can stand alone." code={PROGRESS_CODE}>
        <div className="w-full max-w-xl">
          <Alert role="status">
            <Spinner />
            <AlertTitle>Loading DNS instructions</AlertTitle>
          </Alert>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Several paragraphs" note="Long titles wrap, and links in the text are underlined." code={LONG_CODE}>
        <div className="w-full max-w-md">
          <Alert variant="warning" role="status">
            <AlertTitle>The last 3 alerts to the ticket system failed, so nobody got a ticket</AlertTitle>
            <AlertDescription>
              <p>tickets.harborpine.example returned 404 each time. Check that the URL still exists, then send a test alert.</p>
              <p>Read <a href="#failures">how channels fail</a>.</p>
            </AlertDescription>
          </Alert>
        </div>
      </SpecimenSection>
    </>
  );
}
