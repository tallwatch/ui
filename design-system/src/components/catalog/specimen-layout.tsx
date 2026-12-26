"use client";

import { useHighlightedCode } from "@tallwatch/ui/hooks/use-highlighted-code";
import { cn } from "@tallwatch/ui/lib/cn";
import { CodeBlockContent, CodeBlockLine } from "@tallwatch/ui/primitives/code-block";
import { CopyButton } from "@tallwatch/ui/primitives/copy-button";
import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import type { ReactNode } from "react";

// Every specimen pairs a short heading and note with the real component on a
// quiet stage, and its code below in the same tray.
export function SpecimenSection({
  title,
  note,
  code,
  align = "center",
  children,
}: {
  title: string;
  note?: ReactNode;
  code?: string;
  align?: "center" | "stretch";
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex max-w-2xl flex-col gap-1">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        {note ? (
          <p className="text-sm text-pretty text-muted-foreground">
            {note}
          </p>
        ) : null}
      </div>
      <Panel>
        <PanelContent padding="none">
          <div
            className={cn(
              "flex w-full flex-col gap-4 bg-background",
              align === "center"
                ? "min-h-52 items-center justify-center px-6 py-10"
                : "min-h-40 justify-center p-6",
            )}
          >
            {children}
          </div>
        </PanelContent>
        {code ? <SpecimenCode code={code} /> : null}
      </Panel>
    </section>
  );
}

// The copy button floats over the code, so the code is as wide as the stage.
export function SpecimenCode({ code }: { code: string }) {
  const lines = useHighlightedCode(code, "tsx");
  return (
    <div className="relative flex max-h-64 min-w-0 flex-col">
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
      <div className="absolute top-2 right-2">
        <CopyButton value={code} variant="outline" size="icon-xs" aria-label="Copy code" />
      </div>
    </div>
  );
}
