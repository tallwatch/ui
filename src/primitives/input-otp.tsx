"use client"

import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { OTPInput, OTPInputContext, REGEXP_ONLY_DIGITS } from "input-otp"
import { cn } from "@tallwatch/ui/lib/cn"

function InputOTP({
  className,
  ...props
}: React.ComponentProps<typeof OTPInput>) {
  return (
    <FieldPrimitive.Control
      id={props.id}
      aria-describedby={props["aria-describedby"]}
      // Only the links: input-otp calls onChange with the code, and Base UI's handler wants an event.
      render={(field) => (
        <OTPInput
          data-slot="input-otp"
          containerClassName="group/input-otp flex w-full items-center gap-5 has-disabled:opacity-50"
          spellCheck={false}
          pattern={REGEXP_ONLY_DIGITS}
          // Apps show and copy codes as "123 456"; the pattern alone would refuse that paste.
          pasteTransformer={(text) => text.replace(/[\s-]/g, "")}
          className={cn("disabled:cursor-not-allowed", className)}
          {...props}
          id={field.id}
          aria-describedby={field["aria-describedby"]}
        />
      )}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex min-w-0 flex-1 items-center gap-2",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex h-12 min-w-0 flex-1 items-center justify-center rounded-md border border-input text-lg font-medium tabular-nums shadow-xs transition-[color,box-shadow] outline-none data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 group-has-aria-invalid/input-otp:border-destructive group-has-aria-invalid/input-otp:data-[active=true]:border-destructive group-has-aria-invalid/input-otp:data-[active=true]:ring-destructive/20 dark:bg-input/30 dark:group-has-aria-invalid/input-otp:data-[active=true]:ring-destructive/40",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-5 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      )}
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot }
