import assert from "node:assert/strict";
import { test } from "node:test";
import {
  dayCaps,
  dayDetail,
  dayValueText,
  floorFixed,
  formatUptimePct,
  periodUptime,
  stepDay,
  trackCap,
  trackSlots,
  type UptimeDay,
} from "../src/lib/uptime-track.ts";

const day = (over: Partial<UptimeDay> = {}): UptimeDay => ({
  date: "2026-11-14",
  uptimePct: 100,
  downSec: 0,
  degradedSec: 0,
  maintenanceSec: 0,
  ...over,
});

test("layout picks the most days that stay ≥3px", () => {
  assert.equal(trackSlots(700, 90), 90);
  assert.equal(trackSlots(300, 90), 60);
  assert.equal(trackSlots(100, 90), 30);
  assert.equal(trackSlots(800, 7), 7);
  assert.equal(trackSlots(800, 30), 30);
  assert.equal(trackSlots(800, 45), 30);
});

test("an unmeasured track renders its cap, for CSS to trim", () => {
  assert.equal(trackSlots(0, 90), 90);
  assert.equal(trackSlots(0, 75), 60);
  assert.equal(trackSlots(0, 7), 7);
  assert.equal(trackCap(45), 30);
});

test("caps are proportional, keep a minimum, and stack within the height", () => {
  const opts = { showDegraded: true, heightPx: 22, minPx: 3 };
  assert.deepEqual(dayCaps(day({ downSec: 40 }), opts), [{ kind: "down", px: 3 }]);
  assert.deepEqual(dayCaps(day({ downSec: 43_200 }), opts), [{ kind: "down", px: 11 }]);
  const full = dayCaps(day({ downSec: 86_400, degradedSec: 600 }), opts);
  assert.deepEqual(full, [{ kind: "down", px: 22 }]);
  assert.deepEqual(dayCaps(day({ degradedSec: 600 }), { ...opts, showDegraded: false }), []);
  assert.equal(dayCaps(day({ downSec: 60, maintenanceSec: 3600 }), opts).length, 2);
});

test("readout and spoken text", () => {
  const d = day({ uptimePct: 99.236, downSec: 660, incidents: [{ href: "/i/1", label: "API down" }] });
  assert.equal(dayDetail(d, true), "99.23% · 11m down · 1 incident");
  assert.equal(dayValueText(d, true), "Nov 14: 99.23% up, 11 minutes down, 1 incident");
  assert.equal(dayValueText(day({ uptimePct: null }), true), "Nov 14: no data");
  assert.equal(dayDetail(day({ degradedSec: 300 }), false), "100.00%");
  assert.equal(dayDetail(day({ uptimePct: 91.3, downSec: 7500 }), true).split(" · ")[1], "2h 5m down");
});

test("period uptime floors and ignores no-data days", () => {
  assert.equal(periodUptime([day({ uptimePct: 99.999 }), day({ uptimePct: 99.993 })]), "99.99");
  assert.equal(periodUptime([day({ uptimePct: null })]), null);
});

test("period uptime weights days by counted checks", () => {
  const busy = day({ uptimePct: 100, upChecks: 8386, countedChecks: 8386 });
  const blocked = day({ uptimePct: 0, upChecks: 0, countedChecks: 1 });
  const noData = day({ uptimePct: null, upChecks: 0, countedChecks: 0 });
  assert.equal(periodUptime([busy, blocked]), "99.98");
  assert.equal(periodUptime([busy, blocked, noData]), "99.98");
  assert.equal(periodUptime([noData]), null);
  assert.equal(dayDetail(noData, false), "No data");
});

test("period uptime matches the seven reported days for xairlab.com", () => {
  const days = [[8386, 8386], [6546, 6546], [0, 1], [0, 7], [0, 1], [0, 0], [0, 0]].map(
    ([upChecks, countedChecks]) =>
      day({ upChecks, countedChecks, uptimePct: countedChecks ? (upChecks / countedChecks) * 100 : null }),
  );
  assert.equal(periodUptime(days), "99.93");
});

test("keyboard steps clamp and clear", () => {
  assert.equal(stepDay("ArrowLeft", null, 30), 28);
  assert.equal(stepDay("ArrowRight", 29, 30), 29);
  assert.equal(stepDay("PageUp", 3, 30), 0);
  assert.equal(stepDay("End", 0, 30), 29);
  assert.equal(stepDay("Escape", 5, 30), null);
  assert.equal(stepDay("a", 5, 30), undefined);
});

test("uptime floors instead of rounding up", () => {
  assert.equal(formatUptimePct(99.996), "99.99");
  assert.equal(formatUptimePct(99.999999), "99.99");
  assert.equal(formatUptimePct(100), "100.00");
  assert.equal(formatUptimePct(0), "0.00");
  assert.equal(formatUptimePct(null), null);
  assert.equal(formatUptimePct(Number.NaN), null);
  assert.equal(floorFixed(0.29, 2), "0.29");
  assert.equal(floorFixed(98.5, 1), "98.5");
});
