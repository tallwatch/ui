import { cn } from "@tallwatch/ui/lib/cn";
import type { ReactNode } from "react";

const FACE =
  "col-start-1 row-start-1 flex min-w-0 items-baseline justify-between gap-3 transition duration-120 ease-out motion-reduce:translate-y-0";

export function UptimeTrackReadout({
  label,
  summary,
  day,
}: {
  label: ReactNode;
  summary?: ReactNode;
  day: { title: string; detail: string } | null;
}) {
  return (
    <div className="grid text-sm">
      <div aria-hidden={day !== null} className={cn(FACE, day ? "-translate-y-0.5 opacity-0" : "opacity-100")}>
        <span className="truncate font-medium text-foreground">{label}</span>
        {summary ? <span className="shrink-0 text-muted-foreground">{summary}</span> : null}
      </div>
      <div aria-hidden="true" className={cn(FACE, day ? "opacity-100" : "translate-y-0.5 opacity-0")}>
        <span className="truncate text-foreground">{day?.title}</span>
        <span className="shrink-0 text-muted-foreground">{day?.detail}</span>
      </div>
    </div>
  );
}
