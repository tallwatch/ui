"use client";

import {
  type CopyStatus,
  useCopyToClipboard,
} from "@tallwatch/ui/hooks/use-copy-to-clipboard";
import { Check, CircleAlert, Copy } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { cn } from "@tallwatch/ui/lib/cn";
import { Button } from "@tallwatch/ui/primitives/button";
import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";

const CROSSFADE = { type: "spring", stiffness: 260, damping: 34, mass: 0.8 } as const;
const INSTANT = { duration: 0 } as const;

const STATUSES: CopyStatus[] = ["idle", "copied", "error"];
const ICON = { idle: Copy, copied: Check, error: CircleAlert } as const;
const TONE = {
  idle: "",
  copied: "text-status-up-foreground",
  error: "text-status-down-foreground",
} as const;

function CopyStatusIcon({
  status,
  reduced,
}: {
  status: CopyStatus;
  reduced: boolean;
}) {
  const transition = reduced ? INSTANT : CROSSFADE;
  return (
    <span className="grid shrink-0 place-items-center" aria-hidden="true">
      {STATUSES.map((s) => {
        const active = s === status;
        return (
          <motion.span
            key={s}
            initial={false}
            animate={
              active
                ? { opacity: 1, scale: 1 }
                : reduced
                  ? { opacity: 0, scale: 1 }
                  : { opacity: 0, scale: 0.82 }
            }
            transition={transition}
            className={cn(
              "col-start-1 row-start-1 inline-flex items-center justify-center",
              TONE[s],
            )}
          >
            <Icon icon={ICON[s]} />
          </motion.span>
        );
      })}
    </span>
  );
}

type CopyButtonProps = Omit<ComponentProps<typeof Button>, "onClick"> & {
  value: string;
  children?: ReactNode;
  layout?: "action" | "value";
  fullWidth?: boolean;
};

const LABEL = { copied: "Copied", error: "Copy failed" } as const;

export function CopyButton({
  value,
  children,
  layout = "action",
  fullWidth = false,
  variant,
  size,
  className,
  "aria-label": ariaLabel,
  ...props
}: CopyButtonProps) {
  const reduced = useReducedMotion() === true;
  const { status, copy } = useCopyToClipboard({ timeout: 1800 });

  const resolvedVariant =
    variant ?? (layout === "value" ? "secondary" : "outline");
  const resolvedSize =
    size ?? (layout === "value" ? "sm" : children == null ? "icon-sm" : "sm");
  const resolvedAriaLabel =
    ariaLabel ?? (layout === "value" ? `Copy ${value}` : undefined);
  const label: Record<CopyStatus, ReactNode> = {
    idle: children,
    ...LABEL,
  };
  const transition = reduced ? INSTANT : CROSSFADE;

  return (
    <>
      <Button
        {...props}
        variant={resolvedVariant}
        size={resolvedSize}
        aria-label={resolvedAriaLabel}
        data-copy-status={status}
        className={
          layout === "value"
            ? cn("max-w-full", fullWidth ? "w-full justify-between" : "w-fit", className)
            : className
        }
        onClick={() => {
          void copy(value);
        }}
      >
        {layout === "value" ? (
          <>
            <span className="truncate font-normal">{value}</span>
            <CopyStatusIcon status={status} reduced={reduced} />
          </>
        ) : (
          <>
            <CopyStatusIcon status={status} reduced={reduced} />
            {children == null ? null : (
              <span className="relative grid place-items-center">
                {STATUSES.map((s) => {
                  const active = s === status;
                  return (
                    <motion.span
                      key={s}
                      aria-hidden={!active}
                      initial={false}
                      animate={
                        active
                          ? { opacity: 1, y: 0, filter: "blur(0px)" }
                          : reduced
                            ? { opacity: 0, y: 0, filter: "blur(0px)" }
                            : { opacity: 0, y: 3, filter: "blur(3px)" }
                      }
                      transition={transition}
                      className={cn(
                        "col-start-1 row-start-1 whitespace-nowrap",
                        s === "error" && "text-status-down-foreground",
                      )}
                    >
                      {label[s]}
                    </motion.span>
                  );
                })}
              </span>
            )}
          </>
        )}
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {status === "idle" ? "" : LABEL[status]}
      </span>
    </>
  );
}
