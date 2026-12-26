import * as React from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { Avatar as DiceBear, Style } from "@dicebear/core/lite";
import glass from "@dicebear/styles/glass.json";
import shapeFace from "@dicebear/styles/shape-face.json";
import { cn } from "@tallwatch/ui/lib/cn";

function Avatar({
  className,
  size = "default",
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "default" | "xs" | "sm" | "lg" | "xl";
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded select-none after:absolute after:inset-0 after:rounded after:border after:border-border after:mix-blend-darken data-[size=xl]:size-14 data-[size=lg]:size-10 data-[size=sm]:size-6 data-[size=xs]:size-4 dark:after:mix-blend-lighten",
        className,
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded object-cover",
        className,
      )}
      {...props}
    />
  );
}

// Drawn here from the name, never fetched: DiceBear's hosted API would receive every name.
const ART: Record<"person" | "org", Style> = { person: new Style(shapeFace), org: new Style(glass) };
const drawn = new Map<string, string>();

function art(kind: keyof typeof ART, seed: string): string {
  const key = `${kind}:${seed}`;
  let uri = drawn.get(key);
  if (!uri) {
    uri = new DiceBear(ART[kind], { seed }).toDataUri();
    drawn.set(key, uri);
  }
  return uri;
}

function AvatarFallback({
  className,
  children,
  kind = "person",
  ...props
}: AvatarPrimitive.Fallback.Props & {
  /** What a name passed as children draws: a face for a person, a colour field for an organization. */
  kind?: keyof typeof ART;
}) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs group-data-[size=xs]/avatar:text-xs",
        className,
      )}
      {...props}
    >
      {typeof children === "string" ? (
        <img src={art(kind, children.trim().toLowerCase())} alt="" className="size-full rounded" />
      ) : (
        children
      )}
    </AvatarPrimitive.Fallback>
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-card",
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded bg-muted text-sm text-muted-foreground ring-2 ring-card group-has-data-[size=sm]/avatar-group:size-6",
        className,
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount };
