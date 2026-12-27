"use client";

import { periodUptime } from "@tallwatch/ui/lib/uptime-days";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@tallwatch/ui/primitives/table";
import {
  type UptimeDay,
  UptimeTrack,
} from "@tallwatch/ui/primitives/uptime-track";

const TODAY = Date.UTC(2026, 11, 9);

const history = (daysAgo: number, downSec: number): UptimeDay[] =>
  Array.from({ length: 90 }, (_, i) => {
    const age = 89 - i;
    const down = age === daysAgo ? downSec : 0;
    return {
      date: new Date(TODAY - age * 86_400_000).toISOString().slice(0, 10),
      uptimePct: 100 - (down / 86_400) * 100,
      downSec: down,
      degradedSec: 0,
      maintenanceSec: 0,
      partial: age === 0,
    };
  });

const MONITORS = [
  { name: "Storefront", days: history(9, 28_800) },
  { name: "Product search", days: history(9, 43_200) },
  { name: "Image CDN", days: history(40, 7200) },
];

export default function MonitorList() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Monitor</TableHead>
          <TableHead>Last 90 days</TableHead>
          <TableHead align="end">Uptime</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {MONITORS.map(({ name, days }) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell>
              <div className="w-92">
                <UptimeTrack variant="compact" days={days} label={name} />
              </div>
            </TableCell>
            <TableCell align="end">{periodUptime(days)}%</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
