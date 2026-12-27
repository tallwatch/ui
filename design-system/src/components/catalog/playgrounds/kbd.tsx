"use client";

import { CornerDownLeft } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { Kbd, KbdGroup } from "@tallwatch/ui/primitives/kbd";
import { Playground } from "../playground";

const CONTROLS = {
  keys: ["2", "1", "3"],
  icon: [false, true],
} as const;

const BEFORE_ENTER = { "1": [], "2": ["Ctrl"], "3": ["Ctrl", "Shift"] };

type Values = { keys: keyof typeof BEFORE_ENTER; icon: boolean };

function code(_: string, { keys, icon }: Values) {
  const enter = `<Kbd>
  <Icon icon={CornerDownLeft} />
  <span className="sr-only">Enter</span>
</Kbd>`;
  const all = [...BEFORE_ENTER[keys].map((key) => `<Kbd>${key}</Kbd>`), icon ? enter : "<Kbd>Enter</Kbd>"].join("\n");
  const imports = `import { CornerDownLeft } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
`;
  const indent = (text: string) => text.replace(/^/gm, "  ");
  return `${icon ? imports : ""}import { Kbd${keys === "1" ? "" : ", KbdGroup"} } from "@tallwatch/ui/primitives/kbd";

<p className="text-sm/7 text-muted-foreground">
  Press{" "}
${indent(keys === "1" ? all : `<KbdGroup>\n${indent(all)}\n</KbdGroup>`)}{" "}
  to post the update.
</p>`;
}

export default function KbdPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ keys, icon }) => {
        const enter = icon ? (
          <Kbd>
            <Icon icon={CornerDownLeft} />
            <span className="sr-only">Enter</span>
          </Kbd>
        ) : (
          <Kbd>Enter</Kbd>
        );
        return (
          <p className="text-sm/7 text-muted-foreground">
            Press{" "}
            {keys === "1" ? (
              enter
            ) : (
              <KbdGroup>
                {BEFORE_ENTER[keys].map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
                {enter}
              </KbdGroup>
            )}{" "}
            to post the update.
          </p>
        );
      }}
    </Playground>
  );
}
