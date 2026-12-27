import type { ApiDoc } from "../component-doc";

export default {
  UptimeTrack: {
    does: "The row of bars, one per day.",
    props: {
      days: {
        type: "{ date, uptimePct, downSec, degradedSec, maintenanceSec, partial?, incidents? }[]",
        required: true,
        does: "One entry per day, oldest first, with no gaps. `date` is `YYYY-MM-DD`, and `uptimePct` is 0 to 100, or `null` without checks. The `Sec` fields are seconds of that day. `partial` marks today. `incidents` is a list of `{ href, label }`. The track shows the last 90, 60 or 30 days, so 89 days show as 60.",
      },
      label: { type: "string", required: true, does: "The name of what is measured. It is also the title when `title` is not set." },
      title: { type: "ReactNode", does: "Replaces the label above the bars. Full variant only." },
      summary: { type: "ReactNode", does: "The figure above the bars, usually the uptime of the period. Full variant only." },
      variant: {
        values: {
          full: "28px tall, with the name, the summary and the dates around it.",
          compact: "16px tall, for a table row. The day shows in a tooltip.",
        },
        default: "full",
      },
      showDegraded: { type: "boolean", default: "true", does: "Shows slow or partly failing time in amber and in the text of the day." },
      onNavigate: { type: "(href: string) => void", does: "Runs with the `href` of the incident someone opens. Without it the browser loads the page." },
    },
  },
  UptimeTrackSkeleton: {
    does: "Stands in for the track while the days load.",
    props: {
      variant: {
        values: { full: "Stands in for a full track.", compact: "Stands in for a compact track." },
        default: "compact",
      },
      title: { type: "ReactNode", does: "The name above the bars. Full variant only." },
    },
  },
  "periodUptime()": {
    does: "The uptime of all the days as text, such as `99.98`, or `null` when no day has data. It rounds down. Import it from `lib/uptime-days`, which is installed with the track.",
    props: {
      days: { type: "UptimeDay[]", required: true, does: "The same days as the track. Add `upChecks` and `countedChecks` to each day to weigh it by its checks." },
    },
  },
  UptimeTrackDay: { does: "One bar. The track draws these for you." },
  UptimeTrackReadout: { does: "The line above the bars. The full track includes it." },
  UptimeTrackStart: { does: "The label under the first bar. The full track includes it." },
} satisfies ApiDoc<
  typeof import("@tallwatch/ui/primitives/uptime-track") &
    typeof import("@tallwatch/ui/primitives/uptime-track-skeleton") &
    typeof import("@tallwatch/ui/primitives/uptime-track-day") &
    typeof import("@tallwatch/ui/primitives/uptime-track-readout")
>;
