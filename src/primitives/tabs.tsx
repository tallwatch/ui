import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cn } from "@tallwatch/ui/lib/cn"

function Tabs({
  className,
  fill = false,
  ...props
}: TabsPrimitive.Root.Props & {
  fill?: boolean
}) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-fill={fill || undefined}
      className={cn("group/tabs flex flex-col gap-6", fill && "min-h-0 flex-1 gap-0", className)}
      {...props}
    />
  )
}

function TabsList({ className, children, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "relative flex w-full shrink-0 gap-4 overflow-x-auto border-b pb-1.5 text-muted-foreground select-none",
        className
      )}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        renderBeforeHydration
        className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) transition-[translate,width] duration-120 ease-out bg-foreground motion-reduce:transition-none"
      />
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex h-8 shrink-0 cursor-default items-center justify-center gap-1.5 rounded-md border border-transparent px-1 py-1.5 text-sm font-medium tracking-[-0.01em] whitespace-nowrap text-muted-foreground transition-[color,box-shadow] duration-120 ease-out hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 data-active:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(
        "flex-1 rounded-md text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 group-data-fill/tabs:flex group-data-fill/tabs:min-h-0 group-data-fill/tabs:flex-col",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
