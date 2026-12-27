"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@tallwatch/ui/primitives/breadcrumb";
import { Skeleton } from "@tallwatch/ui/primitives/skeleton";
import Link from "next/link";
import { Fragment } from "react";
import { Playground } from "../playground";

const CONTROLS = {
  levels: ["3", "2"],
  name: ["short", "long", "loading"],
} as const;

const LINKS = {
  "2": [{ label: "Channels", path: "channels" }],
  "3": [
    { label: "Settings", path: "settings" },
    { label: "Channels", path: "channels" },
  ],
};

const NAMES = { short: "Slack", long: "Slack, #incidents for the people on call this week" };

type Values = { levels: keyof typeof LINKS; name: (typeof CONTROLS.name)[number] };

const code = (_: string, { levels, name }: Values) => `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@tallwatch/ui/primitives/breadcrumb";
${name === "loading" ? 'import { Skeleton } from "@tallwatch/ui/primitives/skeleton";\n' : ""}import Link from "next/link";

<Breadcrumb>
  <BreadcrumbList>${LINKS[levels]
    .map(
      ({ label, path }) => `
    <BreadcrumbItem>
      <BreadcrumbLink render={<Link href="/${path}" />}>
        ${label}
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />`,
    )
    .join("")}
    <BreadcrumbItem>
      <BreadcrumbPage>
        ${
          name === "loading"
            ? `<span className="sr-only">Loading</span>
        <span className="block h-4 w-24">
          <Skeleton />
        </span>`
            : NAMES[name]
        }
      </BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`;

export default function BreadcrumbPlayground() {
  return (
    <Playground controls={CONTROLS} code={code}>
      {({ levels, name }) => (
        <div className="flex w-full max-w-sm justify-center">
          <div className="min-w-0">
            <Breadcrumb>
              <BreadcrumbList>
                {LINKS[levels].map(({ label, path }) => (
                  <Fragment key={path}>
                    <BreadcrumbItem>
                      <BreadcrumbLink render={<Link href={`#${path}`} />}>{label}</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                  </Fragment>
                ))}
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    {name === "loading" ? (
                      <>
                        <span className="sr-only">Loading</span>
                        <span className="block h-4 w-24">
                          <Skeleton />
                        </span>
                      </>
                    ) : (
                      NAMES[name]
                    )}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
      )}
    </Playground>
  );
}
