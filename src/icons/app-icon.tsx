import {
  TALLWATCH_MARK_PATH,
  TALLWATCH_MARK_VIEW_BOX,
} from "@tallwatch/ui/brand/mark";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const appIconVariants = cva("shrink-0", {
  variants: {
    size: { sm: "size-3.5", md: "size-4", lg: "size-6", xl: "size-7" },
    tone: { inherit: "", foreground: "text-foreground" },
  },
  defaultVariants: { size: "lg", tone: "inherit" },
});

function TallwatchMark(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox={TALLWATCH_MARK_VIEW_BOX}
      fill="currentColor"
      role="img"
      aria-label="Tallwatch"
      {...props}
    >
      <path d={TALLWATCH_MARK_PATH} />
    </svg>
  );
}

function AppIcon({
  size,
  tone,
  decorative,
}: VariantProps<typeof appIconVariants> & { decorative?: boolean }) {
  return (
    <TallwatchMark
      className={appIconVariants({ size, tone })}
      aria-hidden={decorative}
    />
  );
}

function TallwatchLogo({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <AppIcon size="xl" decorative={wordmark} />
      {wordmark ? (
        <span className="text-xl font-semibold tracking-tight text-foreground">
          Tallwatch
        </span>
      ) : null}
    </span>
  );
}

export { AppIcon, TallwatchLogo, TallwatchMark };
