"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@tallwatch/ui/lib/cn"
import {
  CheckIcon,
  ChevronRightIcon,
} from "@tallwatch/ui/icons"

const EASE = [0.23, 1, 0.32, 1] as const
const SLIDE = { type: "spring", stiffness: 700, damping: 46, mass: 0.5 } as const
const NONE = { duration: 0 } as const
const ITEM =
  "relative z-10 flex min-h-8 cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm wrap-anywhere text-foreground outline-hidden select-none data-disabled:pointer-events-none data-disabled:text-foreground/50 data-disabled:*:not-data-[slot=dropdown-menu-item-description]:opacity-50 has-data-[slot=avatar]:py-1 max-sm:py-2.5 max-sm:has-data-[slot=avatar]:py-2 has-data-[slot=dropdown-menu-item-description]:grid has-data-[slot=dropdown-menu-item-description]:grid-cols-[auto_1fr] has-data-[slot=dropdown-menu-item-description]:gap-y-0 aria-[current=page]:font-medium not-group-has-data-highlighted/dropdown-menu:aria-[current=page]:bg-accent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:data-[slot^=kbd]:ml-auto pointer-coarse:*:data-[slot^=kbd]:hidden"
const ITEM_ICON =
  "[&>svg:not([class*='text-'])]:text-muted-foreground data-highlighted:[&>svg:not([class*='text-'])]:text-foreground data-popup-open:[&>svg:not([class*='text-'])]:text-foreground aria-[current=page]:[&>svg:not([class*='text-'])]:text-foreground"
const ITEM_CHECK =
  "pointer-events-none absolute top-2 right-2 flex size-4 max-sm:top-3 items-center justify-center"

type HighlightBox = {
  top: number
  height: number
  destructive: boolean
  visible: boolean
}

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 6,
  size = "default",
  capHeight = false,
  className,
  children,
  ref,
  container,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<MenuPrimitive.Portal.Props, "container"> &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & {
    size?: "default" | "lg"
    capHeight?: boolean
  }) {
  const reduced = useReducedMotion() === true
  const [listEl, setListEl] = React.useState<HTMLDivElement | null>(null)
  const [box, setBox] = React.useState<HighlightBox>({
    top: 0,
    height: 32,
    destructive: false,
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
    const destructive = active.getAttribute("data-variant") === "destructive"
    const wasVisible = visibleRef.current
    visibleRef.current = true
    setAnimateMove(wasVisible)
    setBox({ top, height, destructive, visible: true })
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
      attributeFilter: ["data-highlighted", "data-variant"],
    })
    return () => observer.disconnect()
  }, [listEl, syncHighlight])

  const pillTransition = reduced
    ? NONE
    : animateMove
      ? { ...SLIDE, opacity: { duration: 0.1, ease: EASE } }
      : {
          y: NONE,
          height: NONE,
          opacity: { duration: 0.1, ease: EASE },
        }

  return (
    <MenuPrimitive.Portal container={container}>
      <MenuPrimitive.Backdrop
        data-slot="dropdown-menu-backdrop"
        className="fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs sm:hidden"
      />
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none max-sm:fixed! max-sm:inset-x-0! max-sm:top-auto! max-sm:bottom-0! max-sm:w-full! max-sm:transform-none!"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          ref={ref}
          data-slot="dropdown-menu-content"
          className={cn(
            "group/dropdown-menu relative z-50 flex max-h-(--available-height) w-max max-w-[min(20rem,var(--available-width))] min-w-40 flex-col overflow-hidden rounded-xl bg-accent p-1 text-popover-foreground shadow-md ring-1 ring-border outline-none data-open:animate-in data-closed:animate-out",
            "sm:origin-(--transform-origin) sm:duration-100 sm:data-open:fade-in-0 sm:data-open:zoom-in-95 sm:data-closed:fade-out-0 sm:data-closed:zoom-out-95 sm:data-[side=bottom]:slide-in-from-top-2 sm:data-[side=left]:slide-in-from-right-2 sm:data-[side=right]:slide-in-from-left-2 sm:data-[side=top]:slide-in-from-bottom-2",
            size === "lg" && "min-w-60",
            capHeight && "max-h-[min(16rem,var(--available-height))]",
            "max-sm:max-h-sheet max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none max-sm:pb-safe max-sm:shadow-lg max-sm:duration-300 max-sm:ease-out max-sm:data-closed:duration-180 max-sm:data-open:slide-in-from-bottom max-sm:data-closed:slide-out-to-bottom max-sm:motion-reduce:animate-none!",
            className
          )}
          {...props}
        >
          <div
            ref={setListEl}
            data-slot="dropdown-menu-list"
            className="relative min-h-0 flex-1 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain rounded-lg bg-card p-1 shadow-xs ring-1 ring-border"
          >
            <motion.span
              aria-hidden="true"
              data-slot="dropdown-menu-highlight"
              initial={false}
              animate={{
                y: box.top,
                height: box.height,
                opacity: box.visible ? 1 : 0,
              }}
              transition={pillTransition}
              className={cn(
                "pointer-events-none absolute inset-x-1 top-0 z-0 rounded-sm transition-colors duration-100",
                box.destructive ? "bg-status-down/10" : "bg-accent"
              )}
            />
            {children}
          </div>
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

function DropdownMenuLabel({
  className,
  ...props
}: MenuPrimitive.GroupLabel.Props) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      className={cn(
        "relative z-10 px-2 py-1.5 text-xs font-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuItem({
  className,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  variant?: "default" | "destructive"
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-variant={variant}
      className={cn(
        ITEM,
        variant === "destructive"
          ? "text-status-down-foreground *:[svg]:text-status-down"
          : ITEM_ICON,
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuItemDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-item-description"
      className={cn(
        "col-span-2 text-xs font-normal text-muted-foreground [svg~&]:col-span-1 [svg~&]:col-start-2",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      className={cn(
        ITEM,
        ITEM_ICON,
        "data-popup-open:bg-accent/70",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -4,
  side = "right",
  sideOffset = 4,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn("min-w-32", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: MenuPrimitive.CheckboxItem.Props) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        ITEM,
        ITEM_ICON,
        "group/dropdown-menu-checkbox-item pr-8",
        className
      )}
      checked={checked}
      {...props}
    >
      <span
        aria-hidden="true"
        data-slot="dropdown-menu-checkbox-item-indicator"
        className={cn(
          ITEM_CHECK,
          "rounded-[3px] border border-foreground/25 bg-card text-primary-foreground transition-[background-color,border-color] duration-120 ease-out group-data-checked/dropdown-menu-checkbox-item:border-primary group-data-checked/dropdown-menu-checkbox-item:bg-primary motion-reduce:transition-none"
        )}
      >
        <CheckIcon
          strokeWidth={2.2}
          className="**:opacity-100! size-3.5 not-group-data-checked/dropdown-menu-checkbox-item:hidden"
        />
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(ITEM, ITEM_ICON, "pr-8", className)}
      {...props}
    >
      <MenuPrimitive.RadioItemIndicator
        data-slot="dropdown-menu-radio-item-indicator"
        className={cn(
          ITEM_CHECK,
          "transition-[opacity,transform] duration-150 ease-out data-starting-style:scale-75 data-starting-style:opacity-0 data-ending-style:scale-75 data-ending-style:opacity-0 motion-reduce:transition-none"
        )}
      >
        <CheckIcon strokeWidth={2} className="**:opacity-100! size-3.5" />
      </MenuPrimitive.RadioItemIndicator>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("relative z-10 -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuItemDescription,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
