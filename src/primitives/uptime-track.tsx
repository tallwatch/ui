"use client";

import {
  dayCaps,
  dayDetail,
  dayLabel,
  dayValueText,
  stepDay,
  trackCap,
  trackSlots,
  type UptimeDay,
} from "@tallwatch/ui/lib/uptime-days";
import { Popover, PopoverContent, PopoverTrigger } from "@tallwatch/ui/primitives/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@tallwatch/ui/primitives/tooltip";
import { UptimeTrackDay, UptimeTrackStart } from "@tallwatch/ui/primitives/uptime-track-day";
import { UptimeTrackReadout } from "@tallwatch/ui/primitives/uptime-track-readout";
import { cn } from "@tallwatch/ui/lib/cn";
import { type CSSProperties, type MouseEvent, type ReactNode, type SyntheticEvent, useEffect, useRef, useState } from "react";

export type { UptimeDay } from "@tallwatch/ui/lib/uptime-days";

const SIZE = { full: { height: 28, pad: 3, minCap: 3 }, compact: { height: 16, pad: 2, minCap: 2 } };
const sig = (d: UptimeDay) => `${d.date}:${d.uptimePct}:${d.downSec}:${d.degradedSec}:${d.maintenanceSec}`;

export function UptimeTrack({
  days,
  label,
  title,
  summary,
  variant = "full",
  showDegraded = true,
  onNavigate,
}: {
  days: ReadonlyArray<UptimeDay>;
  label: string;
  title?: ReactNode;
  summary?: ReactNode;
  variant?: "full" | "compact";
  showDegraded?: boolean;
  onNavigate?: (href: string) => void;
}) {
  const size = SIZE[variant];
  const trayRef = useRef<HTMLDivElement>(null);
  const armed = useRef(false);
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [menu, setMenu] = useState<number | null>(null);
  const [tip, setTip] = useState(false);
  const [dayEl, setDayEl] = useState<Element | null>(null);
  const [baseline, setBaseline] = useState(() => new Set(days.map(sig)));
  const sigKey = days.map(sig).join("|");

  const cap = trackCap(days.length);
  const visible = days.slice(-trackSlots(width ? width - size.pad * 2 : 0, days.length));
  const n = visible.length;
  const act = active !== null && active < n ? active : null;

  useEffect(() => {
    const el = trayRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.getBoundingClientRect().width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => setBaseline(new Set(sigKey.split("|"))), [sigKey]);
  useEffect(() => setDayEl(act === null ? null : (trayRef.current?.children[act] ?? null)), [act]);
  useEffect(() => {
    if (act === null) return setTip(false);
    if (tip) return;
    const t = setTimeout(() => setTip(true), 200);
    return () => clearTimeout(t);
  }, [act, tip]);

  const go = (href: string) => (onNavigate ? onNavigate(href) : window.location.assign(href));
  const open = (i: number) => {
    const links = visible[i]?.incidents ?? [];
    if (links.length > 1) setMenu(i);
    else if (links[0]) go(links[0].href);
  };
  // React also sends the tray the events of the incident popover, which is drawn elsewhere on the page.
  const inTray = (e: SyntheticEvent) => e.currentTarget.contains(e.target as Node);
  const indexAt = (e: MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - size.pad) / (r.width - size.pad * 2);
    return Math.min(n - 1, Math.max(0, Math.floor(x * n)));
  };
  const day = act === null ? null : visible[act];

  const tray = (
    <div
      ref={trayRef}
      role="slider"
      tabIndex={0}
      aria-label={`${label} uptime, last ${n} days`}
      aria-valuemin={0}
      aria-valuemax={Math.max(0, n - 1)}
      aria-valuenow={act ?? n - 1}
      aria-valuetext={visible[act ?? n - 1] ? dayValueText(visible[act ?? n - 1], showDegraded) : "No data"}
      className={cn(
        "@container relative flex w-full touch-pan-y rounded-sm bg-accent inset-shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        variant === "full" ? "h-7 p-0.75" : "h-4 p-0.5",
      )}
      onPointerMove={(e) => (inTray(e) && (e.pointerType === "mouse" || e.buttons) ? setActive(indexAt(e)) : undefined)}
      onPointerDown={(e) => {
        if (!inTray(e)) return;
        const i = indexAt(e);
        armed.current = e.pointerType === "mouse" || act === i;
        setActive(i);
        // Before a tap ends, or the finger leaving clears the day it just picked.
        e.currentTarget.focus({ preventScroll: true });
      }}
      onClick={(e) => (inTray(e) && armed.current && n > 0 ? open(indexAt(e)) : undefined)}
      onPointerLeave={() => (document.activeElement === trayRef.current ? undefined : setActive(null))}
      onFocus={() => setActive((a) => a ?? n - 1)}
      onBlur={() => (menu === null ? setActive(null) : undefined)}
      onKeyDown={(e) => {
        if (!inTray(e)) return;
        if ((e.key === "Enter" || e.key === " ") && act !== null) {
          e.preventDefault();
          open(act);
          return;
        }
        const next = stepDay(e.key, act, n);
        if (next === undefined) return;
        e.preventDefault();
        setActive(next);
      }}
    >
      {visible.map((d, i) => (
        <UptimeTrackDay
          key={sig(d)}
          day={d}
          caps={dayCaps(d, { showDegraded, heightPx: size.height - size.pad * 2, minPx: size.minCap })}
          active={act === i}
          dimmed={act !== null && act !== i}
          enter={!baseline.has(sig(d))}
          age={n - 1 - i}
          cap={cap}
        />
      ))}
      {menu !== null && menu < n ? (
        <Popover open onOpenChange={(o) => (o ? undefined : setMenu(null))}>
          <PopoverTrigger
            nativeButton={false}
            render={
              <span
                aria-hidden="true"
                tabIndex={-1}
                className="pointer-events-none absolute inset-y-0 left-(--anchor-l) w-(--anchor-w)"
                style={{ "--anchor-l": `${(menu / n) * 100}%`, "--anchor-w": `${100 / n}%` } as CSSProperties}
              />
            }
          />
          <PopoverContent side="top" finalFocus={trayRef}>
            <span className="text-xs text-muted-foreground">{dayLabel(visible[menu].date)}</span>
            <ul className="flex flex-col gap-1">
              {(visible[menu].incidents ?? []).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm hover:underline" onClick={(e) => {
                    if (!onNavigate) return;
                    e.preventDefault();
                    setMenu(null);
                    onNavigate(l.href);
                  }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      ) : null}
    </div>
  );

  if (variant === "compact") {
    return (
      <Tooltip open={tip && day !== null}>
        <TooltipTrigger render={tray} />
        <TooltipContent anchor={dayEl}>
          {day ? `${dayLabel(day.date)} · ${dayDetail(day, showDegraded)}` : null}
        </TooltipContent>
      </Tooltip>
    );
  }
  return (
    <div className="flex w-full min-w-0 flex-col gap-1.5">
      <UptimeTrackReadout
        label={title ?? label}
        summary={summary}
        day={day ? { title: dayLabel(day.date), detail: dayDetail(day, showDegraded) } : null}
      />
      {tray}
      <div className="@container flex justify-between text-xs text-muted-foreground">
        <UptimeTrackStart cap={cap} />
        <span>Today</span>
      </div>
    </div>
  );
}
