"use client";

import { CircleAlert, CircleCheck } from "@tallwatch/ui/icons";
import { Icon } from "@tallwatch/ui/icons/icon";
import { cn } from "@tallwatch/ui/lib/cn";
import { Button } from "@tallwatch/ui/primitives/button";
import { Spinner } from "@tallwatch/ui/primitives/spinner";
import { motion, useReducedMotion } from "motion/react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useReducer,
} from "react";

export type ActionState = "idle" | "pending" | "success" | "error";

type ActionFace = { prop: ActionState; face: ActionState };

type ActionEvent =
  | { type: "prop"; state: ActionState }
  | { type: "expire" };

function initialFace(state: ActionState): ActionFace {
  return { prop: state, face: state === "pending" ? "pending" : "idle" };
}

function reduceFace(s: ActionFace, e: ActionEvent): ActionFace {
  if (e.type === "expire") {
    return s.face === "success" || s.face === "error"
      ? { ...s, face: "idle" }
      : s;
  }
  if (e.state === s.prop) return s;
  return { prop: e.state, face: e.state };
}

const CROSSFADE = {
  type: "spring",
  stiffness: 260,
  damping: 34,
  mass: 0.8,
} as const;
const INSTANT = { duration: 0 } as const;
const FACES: ActionState[] = ["idle", "pending", "success", "error"];
const RESET_AFTER_MS = 1400;
const TONE: Record<ActionState, string> = {
  idle: "",
  pending: "text-muted-foreground",
  success: "text-status-up-foreground",
  error: "text-status-down-foreground",
};
// On a filled button these tones fall to about 1:1; its own text colour and the state's icon carry it there.
const FILLED = new Set(["default", "destructive"]);

type ActionButtonProps = ComponentProps<typeof Button> & {
  state: ActionState;
  pendingLabel: ReactNode;
  successLabel: ReactNode;
  errorLabel: ReactNode;
};

export function ActionButton({
  state,
  children,
  pendingLabel,
  successLabel,
  errorLabel,
  className,
  onClick,
  variant = "default",
  ...props
}: ActionButtonProps) {
  const reduced = useReducedMotion() === true;

  const [{ face }, dispatch] = useReducer(reduceFace, state, initialFace);
  useEffect(() => {
    dispatch({ type: "prop", state });
  }, [state]);
  useEffect(() => {
    if (face !== "success" && face !== "error") return;
    const t = setTimeout(() => dispatch({ type: "expire" }), RESET_AFTER_MS);
    return () => clearTimeout(t);
  }, [face]);

  const label: Record<ActionState, ReactNode> = {
    idle: children,
    pending: pendingLabel,
    success: successLabel,
    error: errorLabel,
  };
  const pending = face === "pending";
  const transition = reduced ? INSTANT : CROSSFADE;

  return (
    <>
      <Button
        {...props}
        variant={variant}
        // Busy, not disabled: disabled fades the button to half, and the label with it.
        aria-busy={pending || undefined}
        data-pending={pending || undefined}
        className={cn(
          "data-pending:cursor-default data-pending:active:translate-y-0",
          className,
        )}
        onClick={(event) => {
          if (pending) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
      >
        <span className="relative grid place-items-center">
          {FACES.map((f) => {
            const active = f === face;
            return (
              <motion.span
                key={f}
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
                  "col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap",
                  !FILLED.has(variant ?? "default") && TONE[f],
                )}
              >
                {f === "pending" ? (
                  <Spinner
                    aria-hidden="true"
                    className={cn(
                      "size-3.5",
                      (!pending || reduced) && "animate-none",
                    )}
                  />
                ) : null}
                {f === "success" ? <Icon icon={CircleCheck} size="sm" /> : null}
                {f === "error" ? <Icon icon={CircleAlert} size="sm" /> : null}
                {label[f]}
              </motion.span>
            );
          })}
        </span>
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {face === "idle" ? "" : label[face]}
      </span>
    </>
  );
}
