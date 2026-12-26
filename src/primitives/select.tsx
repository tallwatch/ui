"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@tallwatch/ui/lib/cn"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "@tallwatch/ui/icons"

const EASE = [0.23, 1, 0.32, 1] as const
const SLIDE = { type: "spring", stiffness: 700, damping: 46, mass: 0.5 } as const
const NONE = { duration: 0 } as const

type HighlightBox = {
  top: number
  height: number
  visible: boolean
}

const Select = SelectPrimitive.Root

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  width = "auto",
  variant = "outline",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
  variant?: "outline" | "secondary"
  width?: "auto" | "full"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        width === "full" ? "w-full" : "w-fit",
        variant === "secondary"
          ? "border-transparent bg-secondary bg-clip-padding text-secondary-foreground hover:bg-secondary/80"
          : "border-input bg-transparent shadow-xs dark:bg-input/30 dark:hover:bg-input/50",
        "flex items-center justify-between gap-2 py-1.5 pr-2 pl-2.5 text-sm whitespace-nowrap data-placeholder:text-muted-foreground rounded-md border transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=sm]:in-data-[slot=panel-actions]:h-7 data-[size=sm]:in-data-[slot=panel-actions]:py-1 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="pointer-events-none size-3.5 text-muted-foreground transition-transform duration-150 ease-out [[data-popup-open]_&]:rotate-180 motion-reduce:transition-none" />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  ref,
  container,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<SelectPrimitive.Portal.Props, "container"> &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  const reduced = useReducedMotion() === true
  const [listEl, setListEl] = React.useState<HTMLDivElement | null>(null)
  const [box, setBox] = React.useState<HighlightBox>({
    top: 0,
    height: 32,
    visible: false,
  })
  const [animateMove, setAnimateMove] = React.useState(false)
  const visibleRef = React.useRef(false)

  const syncHighlight = React.useCallback((container: HTMLDivElement) => {
    const active = container.querySelector<HTMLElement>(
      "[data-highlighted]"
    )
    if (!active) {
      visibleRef.current = false
      setBox((prev) => (prev.visible ? { ...prev, visible: false } : prev))
      return
    }
    const cRect = container.getBoundingClientRect()
    const aRect = active.getBoundingClientRect()
    // The popup is still scaling open on the first run, so undo its scale.
    const scale = cRect.height / container.offsetHeight
    const top = (aRect.top - cRect.top) / scale + container.scrollTop - container.clientTop
    const height = active.offsetHeight
    const wasVisible = visibleRef.current
    visibleRef.current = true
    setAnimateMove(wasVisible)
    setBox({ top, height, visible: true })
  }, [])

  React.useEffect(() => {
    if (!listEl) {
      visibleRef.current = false
      setBox((prev) => (prev.visible ? { ...prev, visible: false } : prev))
      return
    }
    const update = () => syncHighlight(listEl)
    update()
    const observer = new MutationObserver(update)
    observer.observe(listEl, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-highlighted"],
    })
    return () => observer.disconnect()
  }, [listEl, syncHighlight])

  const pillTransition = reduced
    ? NONE
    : animateMove
      ? { ...SLIDE, opacity: { duration: 0.1, ease: EASE } }
      : { y: NONE, height: NONE, opacity: { duration: 0.1, ease: EASE } }

  return (
    <SelectPrimitive.Portal container={container}>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={false}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          ref={ref}
          data-slot="select-content"
          className={cn(
            "origin-(--transform-origin) duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 relative isolate z-50 flex max-h-(--available-height) w-max min-w-(--anchor-width) max-w-(--available-width) flex-col overflow-hidden rounded-xl bg-accent p-1 text-popover-foreground shadow-md ring-1 ring-border",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List
            ref={setListEl}
            data-slot="select-list"
            className="relative min-h-0 flex-1 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain rounded-lg bg-card p-1 shadow-xs ring-1 ring-border"
          >
            <motion.span
              aria-hidden="true"
              data-slot="select-highlight"
              initial={false}
              animate={{
                y: box.top,
                height: box.height,
                opacity: box.visible ? 1 : 0,
              }}
              transition={pillTransition}
              className="pointer-events-none absolute inset-x-1 top-0 z-0 rounded-sm bg-accent"
            />
            {children}
          </SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "group/select-item relative z-10 flex min-h-8 w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm text-foreground outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center transition-[opacity,transform] duration-150 ease-out data-starting-style:scale-75 data-starting-style:opacity-0 data-ending-style:scale-75 data-ending-style:opacity-0 motion-reduce:transition-none" />
        }
      >
        <CheckIcon strokeWidth={2} className="**:opacity-100! pointer-events-none size-3.5" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "inset-x-1 top-1 z-20 flex cursor-default items-center justify-center rounded-t-lg bg-card py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "inset-x-1 bottom-1 z-20 flex cursor-default items-center justify-center rounded-b-lg bg-card py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
}
