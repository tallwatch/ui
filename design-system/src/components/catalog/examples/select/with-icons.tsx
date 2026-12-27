"use client";

import { Database, Globe, HeartPulse, Settings } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@tallwatch/ui/primitives/select";

const TYPES = [
  { value: "http", label: "Website", icon: Globe },
  { value: "heartbeat", label: "Cron job or heartbeat", icon: HeartPulse },
  { value: "tcp", label: "Port", icon: Database },
  { value: "dns", label: "DNS record", icon: Settings },
];

export default function MonitorType() {
  return (
    <div className="w-full max-w-xs">
      <Select items={TYPES} defaultValue="http">
        <SelectTrigger width="full" aria-label="Monitor type">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {TYPES.map(({ value, label, icon }) => (
            <SelectItem key={value} value={value}>
              <Icon icon={icon} />
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
