import { cn } from "@tallwatch/ui/lib/cn";
import { cva, type VariantProps } from "class-variance-authority";
import type { IconProps as SolarIconProps } from "@solar-icons/react/lib/types";
import type { ComponentType } from "react";

export type IconProps = SolarIconProps;
export type IconRef = ComponentType<SolarIconProps>;

const boxSize = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-6",
  "2xl": "size-8",
  "3xl": "size-9",
  "4xl": "size-10",
  "5xl": "size-12",
  "6xl": "size-16",
} as const;

const iconVariants = cva("shrink-0", {
  variants: {
    size: boxSize,
    tone: {
      inherit: "",
      muted: "text-muted-foreground",
      foreground: "text-foreground",
      primary: "text-primary",
      destructive: "text-destructive",
      success: "text-status-up-foreground",
      warning: "text-status-degraded-foreground",
      info: "text-status-maintenance-foreground",
      sidebar: "text-sidebar-foreground/70",
    },
    fill: {
      none: "",
      duotone: "fill-current/20",
      solid: "fill-current",
    },
    contrast: {
      duotone: "",
      flat: "**:opacity-100!",
    },
  },
  defaultVariants: {
    contrast: "duotone",
  },
});

type IconVariantProps = VariantProps<typeof iconVariants>;

function Icon({
  icon: Glyph,
  strokeWidth = 1.75,
  size,
  tone,
  fill,
  contrast,
  className,
  ...props
}: Omit<IconProps, "size" | "fill"> & IconVariantProps & { icon: IconRef }) {
  return (
    <Glyph
      strokeWidth={strokeWidth}
      className={cn(iconVariants({ size, tone, fill, contrast }), className)}
      {...props}
    />
  );
}

export { Icon, iconVariants };
export type { IconVariantProps };
