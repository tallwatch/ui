import type { ApiDoc } from "../component-doc";

export default {
  Calendar: {
    does: "One month of days, with buttons for the months around it.",
    props: {
      variant: {
        values: {
          default: "No border, for inside a popover.",
          framed: "A border, for a calendar on the page.",
        },
        default: "default",
      },
      mode: {
        does: "Without a mode, nobody can pick a day.",
        values: {
          single: "One day, the mode this calendar is made for.",
          multiple: "Several separate days.",
          range: "A start and an end. The days between look the same as the ends.",
        },
      },
      selected: { type: "Date | undefined", does: "The picked day in `single` mode." },
      onSelect: {
        type: "(day: Date | undefined) => void",
        does: "Runs when someone picks a day, with `undefined` when they clear it.",
      },
      required: { type: "boolean", default: "false", does: "Stops a second click from clearing the picked day." },
      disabled: {
        type: "Matcher | Matcher[]",
        does: "Days nobody can pick, such as `{ before: today }` or `{ dayOfWeek: [0, 6] }`.",
      },
      defaultMonth: {
        type: "Date",
        default: "The current month",
        does: "The month it opens on.",
      },
      startMonth: { type: "Date", does: "The first month people can go to." },
      endMonth: { type: "Date", does: "The last month people can go to." },
      autoFocus: { type: "boolean", default: "false", does: "Moves focus to the picked day, or to today, when it mounts." },
      today: {
        type: "Date",
        default: "The current day",
        does: "The day with the dot. Pass it from the server when the calendar is in the first render, so both renders agree.",
      },
      showOutsideDays: { type: "boolean", default: "true", does: "Shows the days of the months around it, muted." },
      fixedWeeks: { type: "boolean", default: "true", does: "Always shows six weeks, so the height stays the same." },
      locale: { type: "Locale", default: "English (US)", does: "The language and the first day of the week, from `react-day-picker/locale`." },
    },
  },
} satisfies ApiDoc<typeof import("@tallwatch/ui/primitives/calendar")>;
