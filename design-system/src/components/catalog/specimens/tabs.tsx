"use client";

import { LayoutDashboard, NavIncidents, ScrollText } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@tallwatch/ui/primitives/tabs";
import { SpecimenSection } from "../specimen-layout";
import { PEOPLE } from "./fixtures";

const PAGE_CODE = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@tallwatch/ui/primitives/tabs";

<Tabs value={tab} onValueChange={setTab}>
  <TabsList>
    <TabsTrigger value="overview"><Icon icon={LayoutDashboard} />Overview</TabsTrigger>
    <TabsTrigger value="logs"><Icon icon={ScrollText} />Logs</TabsTrigger>
    <TabsTrigger value="incidents"><Icon icon={NavIncidents} />Incidents</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">...</TabsContent>
</Tabs>`;

const DISABLED_CODE = `<Tabs value={tab}>
  <TabsList>
    <TabsTrigger value="overview" disabled>Overview</TabsTrigger>
    <TabsTrigger value="logs" disabled>Logs</TabsTrigger>
  </TabsList>
</Tabs>`;

const SCROLL_CODE = `<Tabs value={tab} onValueChange={setTab}>
  <TabsList>
    {tabs.map((t) => <TabsTrigger key={t.key} value={t.key}>{t.label}</TabsTrigger>)}
  </TabsList>
</Tabs>`;

const FILL_CODE = `<FormDialog title="Edit schedule">
  <Tabs defaultValue="rotation" fill>
    <div className="shrink-0 px-4 pt-2">
      <TabsList>
        <TabsTrigger value="rotation">Rotation</TabsTrigger>
        <TabsTrigger value="overrides">Overrides</TabsTrigger>
      </TabsList>
    </div>
    <TabsContent value="rotation" keepMounted><ScheduleForm /></TabsContent>
    <TabsContent value="overrides"><FormDialogBody>...</FormDialogBody></TabsContent>
  </Tabs>
</FormDialog>`;

const STATUS_TABS = ["General", "Monitors", "Access", "Domain", "Maintenance", "Subscribers"];
const WEEKS = ["Dec 21", "Dec 28", "Jan 4", "Jan 11", "Jan 18", "Jan 25", "Feb 1", "Feb 8"].map((from, i) => ({
  from,
  person: PEOPLE[i % PEOPLE.length],
}));

export default function TabsSpecimen() {
  return (
    <>
      <SpecimenSection
        title="Page sections"
        note="Click a tab, or move between them with the arrow keys."
        code={PAGE_CODE}
      >
        <div className="w-full max-w-md">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview"><Icon icon={LayoutDashboard} />Overview</TabsTrigger>
              <TabsTrigger value="logs"><Icon icon={ScrollText} />Logs</TabsTrigger>
              <TabsTrigger value="incidents"><Icon icon={NavIncidents} />Incidents</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="text-sm text-muted-foreground">Uptime, response time and recent incidents.</p>
            </TabsContent>
            <TabsContent value="logs">
              <p className="text-sm text-muted-foreground">Every check from every region.</p>
            </TabsContent>
            <TabsContent value="incidents">
              <p className="text-sm text-muted-foreground">The 2 incidents in the last 30 days.</p>
            </TabsContent>
          </Tabs>
        </div>
      </SpecimenSection>
      <SpecimenSection
        title="While loading"
        note="The tabs are known before the data, so the row is already there."
        code={DISABLED_CODE}
      >
        <Tabs value="overview">
          <TabsList>
            <TabsTrigger value="overview" disabled>
              Overview
            </TabsTrigger>
            <TabsTrigger value="logs" disabled>
              Logs
            </TabsTrigger>
            <TabsTrigger value="incidents" disabled>
              Incidents
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </SpecimenSection>
      <SpecimenSection
        title="Many tabs"
        note="Swipe the row sideways to reach the rest."
        code={SCROLL_CODE}
      >
        <div className="w-full max-w-64">
          <Tabs defaultValue="General">
            <TabsList>
              {STATUS_TABS.map((t) => (
                <TabsTrigger key={t} value={t}>
                  {t}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </SpecimenSection>
      <SpecimenSection
        title="Inside a dialog"
        note="The tabs stay put and each view scrolls on its own."
        code={FILL_CODE}
      >
        <div className="flex h-56 w-full max-w-md flex-col overflow-hidden rounded-lg border border-border">
          <Tabs defaultValue="rotation" fill>
            <div className="shrink-0 px-4 pt-2">
              <TabsList>
                <TabsTrigger value="rotation">Rotation</TabsTrigger>
                <TabsTrigger value="overrides">Overrides</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="rotation">
              <ul className="flex flex-col gap-2 overflow-y-auto p-4 text-sm text-muted-foreground">
                {WEEKS.map((week) => (
                  <li key={week.from}>
                    {week.person}, from Monday, {week.from} at 09:00
                  </li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="overrides">
              <p className="p-4 text-sm text-muted-foreground">No overrides yet.</p>
            </TabsContent>
          </Tabs>
        </div>
      </SpecimenSection>
    </>
  );
}
