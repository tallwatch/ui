import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "@tallwatch/ui/lib/cn"

function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer group/switch relative inline-flex h-4 w-7 shrink-0 rounded-sm border transition-[background-color,border-color,box-shadow] duration-180 ease-out outline-none group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:border-primary data-checked:bg-primary data-unchecked:border-muted-foreground/80 data-unchecked:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block h-full w-3 rounded-xs bg-card ring-1 ring-muted-foreground/80 transition-[translate,box-shadow] duration-180 ease-out motion-reduce:transition-none data-checked:translate-x-3.5 data-checked:ring-0 dark:bg-foreground"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
