"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@tallwatch/ui/primitives/breadcrumb";
import { SpecimenSection } from "../specimen-layout";
import { CRUMB_SWITCHER_CODE, CrumbSwitcherDemo } from "./crumb-switcher";
import { LONG_NAME } from "./fixtures";

const TRAIL_CODE = `import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@tallwatch/ui/primitives/breadcrumb";

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink render={<Link href="/settings" />}>Settings</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbLink render={<Link href="/settings/channels" />}>Channels</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Slack</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`;

const LONG_CODE = `<BreadcrumbItem><BreadcrumbPage>{monitor.name}</BreadcrumbPage></BreadcrumbItem>`;

export default function BreadcrumbSpecimen() {
  return (
    <>
      <SpecimenSection
        title="Trail"
        note="Hover a level to see that it opens. The last one does not."
        code={TRAIL_CODE}
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#settings">Settings</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#channels">Channels</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Slack</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </SpecimenSection>
      <SpecimenSection
        title="With a switcher"
        note="The name opens the monitor, and the arrow switches to another one."
        code={CRUMB_SWITCHER_CODE}
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#monitors">Monitors</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <CrumbSwitcherDemo />
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </SpecimenSection>
      <SpecimenSection
        title="Long page name"
        note="Only the name is cut short. The levels above it keep their full width."
        code={LONG_CODE}
      >
        <div className="w-full max-w-sm">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#monitors">Monitors</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{LONG_NAME}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </SpecimenSection>
    </>
  );
}
