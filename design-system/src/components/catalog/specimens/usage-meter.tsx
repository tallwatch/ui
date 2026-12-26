"use client";

import { Button } from "@tallwatch/ui/primitives/button";
import { InlineMeter, RingMeter, UsageMeter } from "@tallwatch/ui/primitives/usage-meter";
import { useState } from "react";
import { SpecimenSection } from "../specimen-layout";

const UPGRADE = <span className="font-medium text-primary">Upgrade to Pro</span>;

const LIVE_CODE = `import { UsageMeter } from "@tallwatch/ui/primitives/usage-meter";

<UsageMeter
  label="Free plan"
  value={cap.used}
  max={cap.limit}
  unit="monitors"
  action={<Link href="/upgrade?plan=pro">Upgrade to Pro</Link>}
/>`;

const SCALE_CODE = `<UsageMeter label="Monitors" value={28} max={100} unit="monitors" />
<UsageMeter label="Servers" value={17} max={20} unit="servers" />
<UsageMeter label="Status pages" value={3} max={3} unit="pages" action={upgrade} />`;

const INLINE_CODE = `<InlineMeter label="Fullest disk" value={disk.pct} detail="/: 36.8 GB of 80.0 GB" />`;

const RING_CODE = `<RingMeter label="CPU" value={cpu.pct} />
<RingMeter label="Network" value={network.pct} of="24h peak" />`;

export default function UsageMeterSpecimen() {
  const [used, setUsed] = useState(6);
  return (
    <>
      <SpecimenSection title="Up to the limit" note="Add monitors to see the warning at 8 of 10 and the upgrade link at 10." align="stretch" code={LIVE_CODE}>
        <UsageMeter label="Free plan" value={used} max={10} unit="monitors" action={UPGRADE} />
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setUsed((u) => Math.max(0, u - 1))}>
            Remove one
          </Button>
          <Button size="sm" variant="outline" onClick={() => setUsed((u) => u + 1)}>
            Add one
          </Button>
        </div>
      </SpecimenSection>
      <SpecimenSection title="Every limit of a plan" note="One segment is one unit up to 40. Above that, the segments show a share of the limit." align="stretch" code={SCALE_CODE}>
        <div className="flex flex-col gap-5">
          <UsageMeter label="Monitors" value={28} max={100} unit="monitors" />
          <UsageMeter label="Servers" value={17} max={20} unit="servers" />
          <UsageMeter
            label="Status pages"
            value={3}
            max={3}
            unit="pages"
            action={<span className="font-medium text-primary">Upgrade to Business</span>}
          />
        </div>
      </SpecimenSection>
      <SpecimenSection title="In a table row" note="Hover a meter for the amounts behind the percentage. A missing value is a dash." code={INLINE_CODE}>
        <div className="flex flex-col items-end gap-3 text-sm">
          <InlineMeter label="Memory" value={58} detail="9.3 GB of 16.0 GB" />
          <InlineMeter label="Fullest disk" value={93} detail="/var/lib/postgresql: 465 GB of 500 GB" />
          <InlineMeter label="Fullest disk" value={100} detail="/var: 20.0 GB of 20.0 GB" />
          <InlineMeter label="Memory" value={null} />
        </div>
      </SpecimenSection>
      <SpecimenSection title="Ring" note="For one percentage beside its figure. A share of something other than a limit, such as a peak, stays neutral." code={RING_CODE}>
        <div className="flex flex-wrap justify-center gap-6">
          <RingMeter label="CPU" value={34} />
          <RingMeter label="Memory" value={81} />
          <RingMeter label="Disk" value={100} />
          <RingMeter label="Network" value={92} of="24h peak" />
          <RingMeter label="Load" value={null} />
        </div>
      </SpecimenSection>
    </>
  );
}
