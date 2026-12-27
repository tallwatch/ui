"use client";

import { ArrowUp } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { cn } from "@tallwatch/ui/lib/cn";
import { Button } from "@tallwatch/ui/primitives/button";
import { type KeyboardEvent, type ReactNode, useEffect, useRef } from "react";

export type LogLevel = "info" | "warning" | "error";

const NEXT = new Set(["ArrowDown", "j"]);
const PREV = new Set(["ArrowUp", "k"]);

function LogView({
  label,
  waiting = 0,
  waitingLabel,
  onShowWaiting,
  onTopChange,
  state,
  children,
}: {
  label: string;
  state?: ReactNode;
  waiting?: number;
  waitingLabel?: (count: number) => string;
  onShowWaiting?: () => void;
  onTopChange?: (atTop: boolean) => void;
  children?: ReactNode;
}) {
  const top = useRef<HTMLDivElement>(null);
  const report = useRef(onTopChange);
  report.current = onTopChange;

  useEffect(() => {
    const el = top.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => report.current?.(e.isIntersecting || e.boundingClientRect.top > 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    const row = (e.target as HTMLElement).closest<HTMLElement>("[data-log-row]");
    if (!row || e.metaKey || e.ctrlKey || e.altKey) return;
    const rows = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-log-row]")];
    const at = rows.indexOf(row);
    const to = NEXT.has(e.key) ? at + 1 : PREV.has(e.key) ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? rows.length - 1 : -2;
    if (to === -2) return;
    e.preventDefault();
    rows[Math.max(0, Math.min(to, rows.length - 1))]?.focus();
  };

  const show = () => {
    onShowWaiting?.();
    top.current?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div
      data-slot="log-view"
      role="region"
      aria-label={label}
      className="relative overflow-clip rounded-xl border border-border bg-card shadow-sm"
    >
      <div ref={top} aria-hidden className="h-px scroll-mt-24" />
      {waiting > 0 && !state ? (
        <div className="sticky top-16 z-20 flex h-0 justify-center">
          <div className="pt-2">
            <Button size="sm" variant="secondary" onClick={show}>
              <Icon icon={ArrowUp} data-icon="inline-start" aria-hidden />
              {waitingLabel?.(waiting) ?? `${waiting} new`}
            </Button>
          </div>
        </div>
      ) : null}
      {state ?? (
        <div className="overflow-x-auto">
          <div role="list" onKeyDown={move} className="w-max min-w-full font-mono text-xs tabular-nums">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

function LogRow({
  level = "info",
  active = false,
  fresh = false,
  onOpen,
  children,
}: {
  level?: LogLevel;
  active?: boolean;
  fresh?: boolean;
  onOpen?: () => void;
  children: ReactNode;
}) {
  return (
    <div
      role="listitem"
      data-slot="log-row"
      data-level={level}
      className={cn(
        "relative border-b border-border",
        "before:absolute before:inset-y-0 before:start-0 before:w-0.5",
        "data-[level=warning]:before:bg-status-degraded data-[level=error]:before:bg-status-down",
        fresh && "motion-safe:animate-in motion-safe:fade-in",
      )}
    >
      <div
        role={onOpen ? "button" : undefined}
        tabIndex={onOpen ? 0 : undefined}
        data-log-row
        aria-current={active || undefined}
        onClick={() => !window.getSelection()?.toString() && onOpen?.()}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
          e.preventDefault();
          onOpen?.();
        }}
        className={cn(
          "flex h-8 items-center gap-4 px-4 whitespace-nowrap transition-colors duration-120 ease-out outline-none",
          "hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
          onOpen && "cursor-pointer",
          active && "bg-muted hover:bg-muted",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function LogCell({
  width,
  align = "start",
  muted = false,
  children,
}: {
  width?: number;
  align?: "start" | "end";
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      style={width ? { minWidth: `${width}ch` } : undefined}
      className={cn(
        width ? "shrink-0" : "flex-1",
        align === "end" && "text-end",
        muted && "text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

export { LogCell, LogRow, LogView };
