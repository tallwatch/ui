"use client";

import {
  Clock,
  Cloud,
  CreditCard,
  Database,
  Globe,
  HeartPulse,
  Image,
  Mail,
  Search,
  Server,
  Shield,
  ShoppingCart,
  Smartphone,
} from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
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
import type { ComponentProps } from "react";
import { toast } from "sonner";
import { keysOf } from "../fixtures";
import { Playground } from "../playground";

type Size = NonNullable<ComponentProps<typeof Empty>["size"]>;

const CONTROLS = {
  size: keysOf<Size>({ default: true, sm: true }),
  picture: ["EmptyWall", "EmptyMedia", "none"],
  EmptyContent: [true, false],
} as const;

const WALL = {
  ...{ Clock, Mail, Database, Globe, ShoppingCart, Server, Cloud },
  ...{ Image, HeartPulse, CreditCard, Search, Shield, Smartphone },
};

type Values = { size: Size; picture: (typeof CONTROLS.picture)[number]; EmptyContent: boolean };

function code(_: string, { size, picture, EmptyContent: action }: Values) {
  const icons = picture === "EmptyWall" ? Object.keys(WALL) : ["Globe"];
  const parts = [
    "Empty",
    action && "EmptyContent",
    ...["EmptyDescription", "EmptyHeader"],
    picture === "EmptyMedia" && "EmptyMedia",
    "EmptyTitle",
    picture === "EmptyWall" && "EmptyWall",
  ];
  const imports = `import {
  ${icons.join(",\n  ")},
} from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
`;
  const wall = `
  <EmptyWall
    icons={icons.map((icon, index) => (
      <Icon key={index} icon={icon} size="lg" />
    ))}
  />`;
  const media = `
    <EmptyMedia>
      <Icon icon={Globe} />
    </EmptyMedia>`;
  const button = `
  <EmptyContent>
    <Button>New monitor</Button>
  </EmptyContent>`;
  return `${picture === "none" ? "" : imports}${action ? 'import { Button } from "@tallwatch/ui/primitives/button";\n' : ""}import {
  ${parts.filter(Boolean).join(",\n  ")},
} from "@tallwatch/ui/primitives/empty";
${picture === "EmptyWall" ? `\nconst icons = [\n  ${icons.join(",\n  ")},\n];\n` : ""}
<Empty${size === "default" ? "" : ` size="${size}"`}>${picture === "EmptyWall" ? wall : ""}
  <EmptyHeader>${picture === "EmptyMedia" ? media : ""}
    <EmptyTitle>No monitors yet</EmptyTitle>
    <EmptyDescription>Watch a website or an API.</EmptyDescription>
  </EmptyHeader>${action ? button : ""}
</Empty>`;
}

export default function EmptyPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ size, picture, EmptyContent: action }) => (
        <Empty size={size}>
          {picture === "EmptyWall" ? (
            <EmptyWall
              icons={Object.entries(WALL).map(([name, icon]) => (
                <Icon key={name} icon={icon} size="lg" />
              ))}
            />
          ) : null}
          <EmptyHeader>
            {picture === "EmptyMedia" ? (
              <EmptyMedia>
                <Icon icon={Globe} />
              </EmptyMedia>
            ) : null}
            <EmptyTitle>No monitors yet</EmptyTitle>
            <EmptyDescription>Watch a website or an API.</EmptyDescription>
          </EmptyHeader>
          {action ? (
            <EmptyContent>
              <Button onClick={() => toast.success("Storefront added")}>New monitor</Button>
            </EmptyContent>
          ) : null}
        </Empty>
      )}
    </Playground>
  );
}
