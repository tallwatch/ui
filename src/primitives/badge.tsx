import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import {
  CheckSolid,
  ErrorSolid,
  InfoSolid,
  MaintenanceSolid,
  PausedSolid,
  PendingSolid,
  WarningSolid,
} from "@tallwatch/ui/icons";
import { Icon, type IconRef } from "@tallwatch/ui/icons/icon";
import { cn } from "@tallwatch/ui/lib/cn";
import { Spinner } from "@tallwatch/ui/primitives/spinner";

type MonitorState = "up" | "degraded" | "down" | "paused" | "unknown";
type DisplayState = MonitorState | "maintenance";
type FeedbackIntent = "info" | "success" | "warning" | "danger";

const MONITOR_STATES: readonly MonitorState[] = [
  "up",
  "degraded",
  "down",
  "paused",
  "unknown",
];

const STATE_LABEL: Record<DisplayState, string> = {
  up: "Up",
  degraded: "Degraded",
  down: "Down",
  paused: "Paused",
  unknown: "Pending",
  maintenance: "Maintenance",
};

const STATE_TINT: Record<DisplayState, string> = {
  up: "bg-status-up/12 text-status-up-foreground",
  degraded: "bg-status-degraded/12 text-status-degraded-foreground",
  down: "bg-status-down/12 text-status-down-foreground",
  paused: "bg-status-paused/12 text-muted-foreground",
  unknown: "bg-status-unknown/12 text-muted-foreground",
  maintenance: "bg-status-maintenance/12 text-status-maintenance-foreground",
};

const INTENT_TINT: Record<FeedbackIntent, string> = {
  info: STATE_TINT.maintenance,
  success: STATE_TINT.up,
  warning: STATE_TINT.degraded,
  danger: STATE_TINT.down,
};

const MARK: Partial<Record<string, { icon: IconRef; color: string }>> = {
  up: { icon: CheckSolid, color: "text-status-up" },
  degraded: { icon: WarningSolid, color: "text-status-degraded" },
  down: { icon: ErrorSolid, color: "text-status-down" },
  paused: { icon: PausedSolid, color: "text-status-paused" },
  unknown: { icon: PendingSolid, color: "text-status-unknown" },
  maintenance: { icon: MaintenanceSolid, color: "text-status-maintenance" },
  info: { icon: InfoSolid, color: "text-status-maintenance" },
  success: { icon: CheckSolid, color: "text-status-up" },
  warning: { icon: WarningSolid, color: "text-status-degraded" },
  danger: { icon: ErrorSolid, color: "text-status-down" },
};

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit max-w-full shrink-0 items-center justify-center gap-1 overflow-hidden rounded px-1.5 align-middle text-xs font-medium whitespace-nowrap transition-[color,background-color] duration-120 ease-out [&>svg]:pointer-events-none [&>svg]:size-3.5!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-foreground/6 text-foreground/75 dark:bg-foreground/10",
        outline: "text-foreground/75 inset-ring inset-ring-foreground/12",
        ...INTENT_TINT,
        ...STATE_TINT,
      },
      weight: {
        medium: "",
        normal: "font-normal",
      },
    },
    defaultVariants: {
      variant: "default",
      weight: "medium",
    },
  },
);

function Badge({
  className,
  variant = "default",
  weight,
  icon,
  loading = false,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** States and intents draw their own mark. Pass an icon to replace it, or null for none. */
    icon?: IconRef | null;
    /** A spinner in place of the mark, for a state that is about to change. */
    loading?: boolean;
  }) {
  const mark = icon === undefined ? MARK[variant ?? "default"] : icon && { icon, color: "" };
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant, weight }), className),
        children: (
          <>
            {loading ? <Spinner /> : mark ? <Icon icon={mark.icon} className={mark.color} aria-hidden /> : null}
            <span className="min-w-0 truncate">{children}</span>
          </>
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

export {
  Badge,
  type BadgeVariant,
  type MonitorState,
  type DisplayState,
  type FeedbackIntent,
  MONITOR_STATES,
  STATE_LABEL,
  STATE_TINT,
  INTENT_TINT,
  MARK,
};
