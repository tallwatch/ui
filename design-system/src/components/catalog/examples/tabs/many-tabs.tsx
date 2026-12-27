"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@tallwatch/ui/primitives/tabs";

const SECTIONS = [
  "General",
  "Monitors",
  "Access",
  "Domain",
  "Maintenance",
  "Subscribers",
];

export default function ManyTabs() {
  return (
    <div className="w-full max-w-64">
      <Tabs defaultValue="General">
        <TabsList aria-label="Status page">
          {SECTIONS.map((name) => (
            <TabsTrigger key={name} value={name}>
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        {SECTIONS.map((name) => (
          <TabsContent key={name} value={name}>
            {name} settings for the status page.
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
