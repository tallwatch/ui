import type { DisplayState } from "@tallwatch/ui/primitives/badge";

type Value = number | null | undefined;

export function floorFixed(value: number, decimals: number): string {
  const f = 10 ** decimals;
  return (Math.floor(value * f + 1e-9) / f).toFixed(decimals);
}

export function formatUptimePct(pct: Value, decimals = 2): string | null {
  if (pct == null || !Number.isFinite(pct)) return null;
  if (pct >= 100) return (100).toFixed(decimals);
  return floorFixed(Math.max(0, pct), decimals);
}

type CheckCounts = {
  upChecks?: number;
  countedChecks?: number;
};

export type UptimeDay = CheckCounts & {
  date: string;
  uptimePct: number | null;
  downSec: number;
  degradedSec: number;
  maintenanceSec: number;
  incidents?: ReadonlyArray<{ href: string; label: string }>;
  partial?: boolean;
};

export type CapKind = Extract<DisplayState, "down" | "degraded" | "maintenance">;

const DAY_SEC = 86_400;
const SLOTS = [90, 60, 30] as const;

const fits = (width: number, n: number, seg: number, gap: number) =>
  width >= n * seg + (n - 1) * gap;

/** The most days a track can show: the largest slot count the data fills. */
export const trackCap = (available: number) => SLOTS.find((n) => n <= available) ?? available;

// Unmeasured (server render, first frame): render the cap and let CSS hide what won't fit.
export function trackSlots(width: number, available: number) {
  if (width <= 0) return trackCap(available);
  return SLOTS.find((n) => n <= available && fits(width, n, 3, 1)) ?? Math.min(30, available);
}

export const isNoData = (d: UptimeDay) =>
  d.uptimePct === null && d.downSec <= 0 && d.maintenanceSec <= 0;

export function dayCaps(
  d: UptimeDay,
  { showDegraded, heightPx, minPx }: { showDegraded: boolean; heightPx: number; minPx: number },
): Array<{ kind: CapKind; px: number }> {
  const parts: Array<[CapKind, number]> = [
    ["down", d.downSec],
    ["degraded", showDegraded ? d.degradedSec : 0],
    ["maintenance", d.maintenanceSec],
  ];
  let left = heightPx;
  const caps: Array<{ kind: CapKind; px: number }> = [];
  for (const [kind, sec] of parts) {
    if (sec <= 0 || left <= 0) continue;
    const px = Math.min(left, Math.max(minPx, (sec / DAY_SEC) * heightPx));
    caps.push({ kind, px: Math.round(px * 100) / 100 });
    left -= px;
  }
  return caps;
}

const dateFmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...opts, timeZone: "UTC" });
const LONG = dateFmt({ weekday: "short", month: "short", day: "numeric" });
const SHORT = dateFmt({ month: "short", day: "numeric" });
const at = (date: string) => new Date(`${date}T00:00:00Z`);

export const dayLabel = (date: string) => LONG.format(at(date));

function shortDuration(sec: number): string {
  if (sec < 60) return `${Math.max(1, Math.round(sec))}s`;
  const min = Math.round(sec / 60);
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  return min % 60 ? `${h}h ${min % 60}m` : `${h}h`;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function spokenDuration(sec: number): string {
  if (sec < 60) return plural(Math.max(1, Math.round(sec)), "second");
  const min = Math.round(sec / 60);
  if (min < 60) return plural(min, "minute");
  const h = Math.floor(min / 60);
  return min % 60 ? `${plural(h, "hour")} ${plural(min % 60, "minute")}` : plural(h, "hour");
}

function parts(d: UptimeDay, showDegraded: boolean, spoken: boolean) {
  const dur = spoken ? spokenDuration : shortDuration;
  const out: string[] = [];
  const pct = formatUptimePct(d.uptimePct);
  if (pct !== null) out.push(spoken ? `${pct}% up` : `${pct}%`);
  if (d.downSec > 0) out.push(`${dur(d.downSec)} down`);
  if (showDegraded && d.degradedSec > 0) out.push(`${dur(d.degradedSec)} degraded`);
  if (d.maintenanceSec > 0) out.push(`${dur(d.maintenanceSec)} maintenance`);
  const n = d.incidents?.length ?? 0;
  if (n > 0) out.push(plural(n, "incident"));
  return out;
}

export function dayDetail(d: UptimeDay, showDegraded: boolean): string {
  if (isNoData(d)) return "No data";
  return parts(d, showDegraded, false).join(" · ");
}

export function dayValueText(d: UptimeDay, showDegraded: boolean): string {
  const date = SHORT.format(at(d.date));
  if (isNoData(d)) return `${date}: no data`;
  return `${date}: ${parts(d, showDegraded, true).join(", ")}`;
}

export function countedUptime(points: ReadonlyArray<CheckCounts>): number | null {
  let up = 0;
  let counted = 0;
  for (const point of points) {
    up += point.upChecks ?? 0;
    counted += point.countedChecks ?? 0;
  }
  return counted > 0 ? (up / counted) * 100 : null;
}

export function periodUptime(days: ReadonlyArray<UptimeDay>): string | null {
  const withData = days.filter((d) => d.uptimePct !== null);
  // Legacy API responses and design examples have percentages without counts.
  if (withData.some((d) => d.upChecks === undefined || !d.countedChecks)) {
    return formatUptimePct(withData.reduce((s, d) => s + (d.uptimePct ?? 0), 0) / withData.length);
  }
  return formatUptimePct(countedUptime(days));
}

export function stepDay(key: string, active: number | null, count: number): number | null | undefined {
  const from = active ?? count - 1;
  const clamp = (i: number) => Math.min(count - 1, Math.max(0, i));
  switch (key) {
    case "ArrowLeft":
      return clamp(from - 1);
    case "ArrowRight":
      return clamp(from + 1);
    case "PageUp":
      return clamp(from - 7);
    case "PageDown":
      return clamp(from + 7);
    case "Home":
      return 0;
    case "End":
      return count - 1;
    case "Escape":
      return null;
    default:
      return undefined;
  }
}
