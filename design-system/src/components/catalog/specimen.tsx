import { cn } from "@tallwatch/ui/lib/cn";
import { Panel, PanelContent } from "@tallwatch/ui/primitives/panel";
import type { ReactNode } from "react";

/** A live demo in a tray, with what belongs to it below: its controls, its code. */
export function Specimen({
  align = "stretch",
  below,
  children,
}: {
  align?: "center" | "stretch";
  below?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="not-typeset mt-4">
      <Panel>
        <PanelContent padding="none">
          <div
            className={cn(
              "flex w-full flex-col justify-center gap-4 bg-background",
              align === "center" ? "min-h-52 items-center px-6 py-10" : "min-h-40 p-6",
            )}
          >
            {children}
          </div>
        </PanelContent>
        {below}
      </Panel>
    </div>
  );
}
