"use client"

import { Field as FieldPrimitive } from "@base-ui/react/field"
import { cva, type VariantProps } from "class-variance-authority"
import { createContext, useContext } from "react"
import { cn } from "@tallwatch/ui/lib/cn"
import { Label } from "@tallwatch/ui/primitives/label"
import { Separator } from "@tallwatch/ui/primitives/separator"

const InFieldContext = createContext(false)

const FIELD_SET_LAYOUT = {
  stack: "",
  // Floated, a legend stops drawing itself on the fieldset's edge and becomes a normal grid item.
  aside:
    "lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-2 lg:*:data-[slot=field-legend]:float-left lg:*:data-[slot=field-legend]:mb-0 lg:*:data-[slot=field-group]:col-start-2 lg:*:data-[slot=field-group]:row-span-2 lg:*:data-[slot=field-group]:row-start-1",
} as const

function FieldSet({
  className,
  layout = "stack",
  ...props
}: React.ComponentProps<"fieldset"> & { layout?: keyof typeof FIELD_SET_LAYOUT }) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn("flex flex-col gap-6", FIELD_SET_LAYOUT[layout], className)}
      {...props}
    />
  )
}

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-3 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base",
        className
      )}
      {...props}
    />
  )
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn("@container/field-group flex w-full flex-col gap-7", className)}
      {...props}
    />
  )
}

const fieldVariants = cva(
  "group/field flex w-full gap-3 data-[invalid=true]:text-status-down-foreground",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        horizontal:
          "flex-row items-center has-[>[role=checkbox]]:gap-2 has-[>[role=radio]]:gap-2 has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
        responsive:
          "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  }
)

function Field({ className, orientation = "vertical", ...props }: React.ComponentProps<"div"> &
  VariantProps<typeof fieldVariants>) {
  return (
    <InFieldContext value>
      <FieldPrimitive.Root
        role="group"
        data-slot="field"
        data-orientation={orientation}
        className={cn(fieldVariants({ orientation }), className)}
        {...props}
      />
    </InFieldContext>
  )
}

function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn("flex flex-1 flex-col gap-1 leading-snug", className)}
      {...props}
    />
  )
}

function FieldLabel({
  className,
  weight = "medium",
  ...props
}: React.ComponentProps<typeof Label> & {
  weight?: "medium" | "normal"
}) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        weight === "normal" && "font-normal",
        "group/field-label flex w-fit gap-2 group-has-[>[role=checkbox][data-disabled],>[role=radio][data-disabled]]/field:opacity-50 has-[>[data-slot=field]]:has-data-checked:border-primary/30 has-[>[data-slot=field]]:has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-accent/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-3 dark:has-[>[data-slot=field]]:has-data-checked:border-primary/20 dark:has-[>[data-slot=field]]:has-data-checked:bg-primary/10",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-label"
      className={`text-sm font-medium ${cn("flex w-fit items-center gap-2 group-has-[>[role=checkbox][data-disabled],>[role=radio][data-disabled]]/field:opacity-50", className)}`}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  const Description = useContext(InFieldContext) ? FieldPrimitive.Description : "p"
  return (
    <Description
      data-slot="field-description"
      className={`text-sm ${cn(
        "text-left font-normal text-pretty text-muted-foreground [[data-variant=legend]+&]:-mt-1.5",
        "last:mt-0 nth-last-2:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}`}
      {...props}
    />
  )
}

function FieldSeparator({ children, className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-separator"
      className={cn("-my-2 flex h-5 items-center gap-2 text-sm", className)}
      {...props}
    >
      <Separator className="flex-1" />
      {children && (
        <>
          <span
            className="shrink-0 text-muted-foreground"
            data-slot="field-separator-content"
          >
            {children}
          </span>
          <Separator className="flex-1" />
        </>
      )}
    </div>
  )
}

function FieldError({ className, ...props }: React.ComponentProps<"div">) {
  const shared = {
    role: "alert",
    "data-slot": "field-error",
    className: `text-sm ${cn("font-normal text-pretty text-status-down-foreground", className)}`,
    ...props,
  }
  return useContext(InFieldContext) ? <FieldPrimitive.Error match {...shared} /> : <div {...shared} />
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
}
