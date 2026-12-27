"use client";

import { Mail } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Button } from "@tallwatch/ui/primitives/button";
import { SettingsGroup, SettingsRow } from "@tallwatch/ui/primitives/settings-row";
import { Switch } from "@tallwatch/ui/primitives/switch";
import { toast } from "sonner";
import { Playground } from "../playground";

const CONTROLS = {
  control: ["switch", "button"],
  media: [false, true],
  disabledReason: [false, true],
} as const;

type Values = { control: "switch" | "button"; media: boolean; disabledReason: boolean };

const REASON = "Add a monitor first.";

const code = (_: string, { control, media, disabledReason }: Values) => {
  const off = disabledReason ? " disabled" : "";
  const isSwitch = control === "switch";
  return `${media ? 'import { Mail } from "@tallwatch/ui/icons";\nimport { Icon } from "@tallwatch/ui/icons/icon";\n' : ""}${
    isSwitch ? "" : 'import { Button } from "@tallwatch/ui/primitives/button";\n'
  }import {
  SettingsGroup,
  SettingsRow,
} from "@tallwatch/ui/primitives/settings-row";${
    isSwitch ? '\nimport { Switch } from "@tallwatch/ui/primitives/switch";' : ""
  }

<SettingsGroup>
  <SettingsRow${media ? "\n    media={<Icon icon={Mail} />}" : ""}
    label="Weekly report"
    description="Uptime and incidents, every Monday."${disabledReason ? `\n    disabledReason="${REASON}"` : ""}${
      isSwitch ? '\n    htmlFor="weekly-report"' : ""
    }
  >
    ${
      isSwitch
        ? `<Switch id="weekly-report" defaultChecked${off} />`
        : `<Button variant="outline" size="sm"${off} onClick={sendReport}>
      Send now
    </Button>`
    }
  </SettingsRow>
</SettingsGroup>`;
};

export default function SettingsRowPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ control, media, disabledReason }) => (
        <div className="w-full max-w-lg">
          <SettingsGroup>
            <SettingsRow
              media={media ? <Icon icon={Mail} /> : undefined}
              label="Weekly report"
              description="Uptime and incidents, every Monday."
              disabledReason={disabledReason ? REASON : undefined}
              htmlFor={control === "switch" ? "play-weekly-report" : undefined}
            >
              {control === "switch" ? (
                <Switch id="play-weekly-report" defaultChecked disabled={disabledReason} />
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  disabled={disabledReason}
                  onClick={() => toast.success("Report sent")}
                >
                  Send now
                </Button>
              )}
            </SettingsRow>
          </SettingsGroup>
        </div>
      )}
    </Playground>
  );
}
