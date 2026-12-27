"use client";

import { LayoutDashboard, ScrollText, Settings } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@tallwatch/ui/primitives/tabs";
import { Playground } from "../playground";

const CONTROLS = {
  icons: [false, true],
  disabled: [false, true],
} as const;

const VIEWS = [
  { value: "overview", label: "Overview", icon: LayoutDashboard, iconName: "LayoutDashboard", text: "Up for the last 12 days." },
  { value: "logs", label: "Logs", icon: ScrollText, iconName: "ScrollText", text: "Last check: 200 OK in 184 ms." },
  { value: "settings", label: "Settings", icon: Settings, iconName: "Settings", text: "Checked every minute." },
];

const code = (_: string, { icons, disabled }: { icons: boolean; disabled: boolean }) => `${
  icons
    ? `import {
  LayoutDashboard,
  ScrollText,
  Settings,
} from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
`
    : ""
}import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@tallwatch/ui/primitives/tabs";

<Tabs defaultValue="overview">
  <TabsList aria-label="Checkout API">
${VIEWS.map(
  ({ value, label, iconName }) => `    <TabsTrigger value="${value}"${disabled && value === "settings" ? " disabled" : ""}>
${icons ? `      <Icon icon={${iconName}} />\n` : ""}      ${label}
    </TabsTrigger>`,
).join("\n")}
  </TabsList>
${VIEWS.map(({ value, text }) => `  <TabsContent value="${value}">\n    ${text}\n  </TabsContent>`).join("\n")}
</Tabs>`;

export default function TabsPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ icons, disabled }) => (
        <div className="w-full max-w-md">
          <Tabs defaultValue="overview">
            <TabsList aria-label="Checkout API">
              {VIEWS.map(({ value, label, icon }) => (
                <TabsTrigger key={value} value={value} disabled={disabled && value === "settings"}>
                  {icons ? <Icon icon={icon} /> : null}
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
            {VIEWS.map(({ value, text }) => (
              <TabsContent key={value} value={value}>
                {text}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}
    </Playground>
  );
}
