"use client";

import * as React from "react";
import { Combobox as ComboboxPrimitive, Input as InputPrimitive } from "@base-ui/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@tallwatch/ui/lib/cn";

import { CheckIcon, ChevronDownIcon, XIcon } from "@tallwatch/ui/icons";

const EASE = [0.23, 1, 0.32, 1] as const;
const LEAVE = [0.4, 0, 1, 1] as const;
const SLIDE = {
  type: "spring",
  stiffness: 700,
  damping: 46,
  mass: 0.5,
} as const;
const CHIP = {
  type: "spring",
  stiffness: 700,
  damping: 46,
  mass: 0.5,
} as const;
const CROSSFADE = {
  type: "spring",
  stiffness: 260,
  damping: 34,
  mass: 0.8,
} as const;
const EXIT = { duration: 0.18, ease: LEAVE } as const;
const NONE = { duration: 0 } as const;

type HighlightBox = {
  top: number;
  height: number;
  visible: boolean;
};

const Combobox = ComboboxPrimitive.Root;

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn(
        "flex h-9 w-full items-center justify-between gap-2 py-1.5 pr-2 pl-2.5 text-sm whitespace-nowrap dark:hover:bg-input/50 rounded-md border border-input bg-transparent shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon className="pointer-events-none size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ease-out in-data-popup-open:rotate-180 motion-reduce:transition-none" />
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxInput({ className, ...props }: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-input"
      className={cn(
        "h-10 w-full shrink-0 rounded-lg bg-card px-3 shadow-xs ring-1 ring-border text-base text-foreground outline-none placeholder:text-muted-foreground pointer-fine:text-sm",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  children,
  ref,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          ref={ref}
          data-slot="combobox-content"
          className={cn(
            "group/combobox-content origin-(--transform-origin) duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 relative flex max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-64 flex-col gap-1 overflow-hidden rounded-xl bg-accent p-1 text-popover-foreground shadow-md ring-1 ring-border",
            className,
          )}
          {...props}
        >
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxList({
  className,
  children,
  ref,
  ...props
}: ComboboxPrimitive.List.Props) {
  const reduced = useReducedMotion() === true;
  const [listEl, setListEl] = React.useState<HTMLDivElement | null>(null);
  const [box, setBox] = React.useState<HighlightBox>({
    top: 0,
    height: 32,
    visible: false,
  });
  const [animateMove, setAnimateMove] = React.useState(false);
  const visibleRef = React.useRef(false);

  const syncHighlight = React.useCallback((container: HTMLDivElement) => {
    const active = container.querySelector<HTMLElement>(
      "[data-highlighted]",
    );
    if (!active) {
      visibleRef.current = false;
      setBox((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const cRect = container.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    // The popup is still scaling open on the first run, so undo its scale.
    const scale = cRect.height / container.offsetHeight;
    const top =
      (aRect.top - cRect.top) / scale + container.scrollTop - container.clientTop;
    const height = active.offsetHeight;
    const wasVisible = visibleRef.current;
    visibleRef.current = true;
    setAnimateMove(wasVisible);
    setBox({ top, height, visible: true });
  }, []);

  React.useEffect(() => {
    if (!listEl) {
      visibleRef.current = false;
      setBox((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const update = () => syncHighlight(listEl);
    update();
    const observer = new MutationObserver(update);
    observer.observe(listEl, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-highlighted"],
    });
    return () => observer.disconnect();
  }, [listEl, syncHighlight]);

  const attachRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      setListEl(node);
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const pillTransition = reduced
    ? NONE
    : animateMove
      ? { ...SLIDE, opacity: { duration: 0.1, ease: EASE } }
      : { y: NONE, height: NONE, opacity: { duration: 0.1, ease: EASE } };

  return (
    <ComboboxPrimitive.List
      ref={attachRef}
      data-slot="combobox-list"
      className={cn(
        "group/combobox-list no-scrollbar relative min-h-0 max-h-72 scroll-py-1 overflow-y-auto overscroll-contain rounded-lg bg-card p-1 shadow-xs ring-1 ring-border data-empty:hidden",
        className,
      )}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        data-slot="combobox-highlight"
        initial={false}
        animate={{
          y: box.top,
          height: box.height,
          opacity: box.visible ? 1 : 0,
        }}
        transition={pillTransition}
        className="pointer-events-none absolute inset-x-1 top-0 z-0 rounded-sm bg-accent"
      />
      {typeof children === "function" ? (
        <ComboboxPrimitive.Collection>{children}</ComboboxPrimitive.Collection>
      ) : (
        children
      )}
    </ComboboxPrimitive.List>
  );
}

function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "group/combobox-item relative z-10 flex min-h-8 w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm text-foreground group-aria-multiselectable/combobox-list:pr-2 outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="hidden size-4 shrink-0 place-items-center rounded-[3px] border border-foreground/25 bg-card text-primary-foreground group-aria-multiselectable/combobox-list:grid group-aria-selected/combobox-item:border-primary group-aria-selected/combobox-item:bg-primary"
      >
        <CheckIcon
          strokeWidth={2.2}
          className="**:opacity-100! size-3.5 not-group-aria-selected/combobox-item:hidden"
        />
      </span>
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex group-aria-multiselectable/combobox-list:hidden size-4 items-center justify-center transition-[opacity,transform] duration-150 ease-out data-starting-style:scale-75 data-starting-style:opacity-0 data-ending-style:scale-75 data-ending-style:opacity-0 motion-reduce:transition-none" />
        }
      >
        <CheckIcon
          strokeWidth={2}
          className="**:opacity-100! pointer-events-none size-3.5"
        />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(className)}
      {...props}
    />
  );
}

function ComboboxLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(
        "px-2 py-1.5 text-xs font-medium text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "hidden w-full justify-center rounded-lg bg-card py-3 text-center text-sm text-muted-foreground shadow-xs ring-1 ring-border group-data-empty/combobox-content:flex",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

const CHIP_BOX =
  "flex h-6 w-fit max-w-full shrink-0 items-center gap-1.5 rounded-sm bg-foreground/6 ps-2 text-xs font-medium whitespace-nowrap text-foreground transition-[background-color,color] duration-120 ease-out outline-none select-none focus-within:bg-primary focus-within:text-primary-foreground data-lit:bg-primary data-lit:text-primary-foreground dark:bg-foreground/10 dark:focus-within:bg-primary dark:data-lit:bg-primary";
const CHIP_REMOVE =
  "grid h-full w-6 shrink-0 place-items-center rounded-e-sm border-s border-current/15 transition-colors duration-120 ease-out outline-none hover:bg-current/10 disabled:pointer-events-none [&>svg]:opacity-60 [&>svg]:transition-opacity [&>svg]:duration-120 [&>svg]:ease-out hover:[&>svg]:opacity-100";
const FIELD_CONTROL =
  "grid size-6 place-items-center rounded-sm text-muted-foreground transition-colors duration-120 ease-out outline-none hover:bg-foreground/6 hover:text-foreground disabled:pointer-events-none";

function ComboboxChips({
  className,
  children,
  ...props
}: ComboboxPrimitive.InputGroup.Props) {
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-chips"
      className={cn(
        "flex min-h-9 items-start rounded-md border border-input bg-transparent bg-clip-padding shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 data-disabled:opacity-50 dark:bg-input/30",
        className,
      )}
      {...props}
    >
      <ComboboxPrimitive.Chips className="flex max-h-28 min-w-0 flex-1 flex-wrap items-center gap-1 overflow-y-auto overscroll-contain p-1.25">
        {children}
      </ComboboxPrimitive.Chips>
      <div className="flex shrink-0 py-1.25 pr-1.25">
        <ComboboxPrimitive.Clear aria-label="Clear all" className={FIELD_CONTROL}>
          <XIcon className="size-3.5" />
        </ComboboxPrimitive.Clear>
        <ComboboxPrimitive.Trigger
          aria-label="Show options"
          className={FIELD_CONTROL}
        >
          <ChevronDownIcon className="size-3.5 transition-transform duration-150 ease-out in-data-popup-open:rotate-180 motion-reduce:transition-none" />
        </ComboboxPrimitive.Trigger>
      </div>
    </ComboboxPrimitive.InputGroup>
  );
}

function ComboboxChip({
  className,
  children,
  ...props
}: ComboboxPrimitive.Chip.Props) {
  const reduced = useReducedMotion() === true;
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      render={
        <motion.div
          layout={reduced ? false : "position"}
          initial={reduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={reduced ? NONE : { default: CHIP, layout: CHIP }}
        />
      }
      className={cn(CHIP_BOX, className)}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ChipRemove
        aria-label="Remove"
        className={CHIP_REMOVE}
        data-slot="combobox-chip-remove"
      >
        <XIcon className="size-3" />
      </ComboboxPrimitive.ChipRemove>
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipsInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn(
        "h-6 min-w-16 flex-1 bg-transparent px-1.25 text-base text-foreground outline-none placeholder:text-muted-foreground in-[[role=toolbar]]:placeholder:text-transparent pointer-fine:text-sm",
        className,
      )}
      {...props}
    />
  );
}

const cleanTag = (raw: string) => raw.trim().replace(/\s+/g, " ");

const tagSplitter = (separators: string[]) =>
  new RegExp(
    `[${separators.map((s) => s.replace(/[\\\]^-]/g, "\\$&")).join("")}\\n\\r\\t]+`,
  );

type TagRejection = "duplicate" | "invalid";

type ComboboxTagInputProps = {
  value: string[];
  onValueChange: (tags: string[]) => void;
  separators?: string[];
  validate?: (candidate: string, tags: string[]) => boolean;
  placeholder?: string;
  hint?: string;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  className?: string;
};

function ComboboxTagInput({
  value: tags,
  onValueChange,
  separators = [","],
  validate,
  placeholder = "Add a tag",
  hint = "Enter adds, Backspace removes",
  disabled = false,
  id,
  "aria-label": ariaLabel,
  className,
}: ComboboxTagInputProps) {
  const reduced = useReducedMotion() === true;
  const [draft, setDraft] = React.useState("");
  const [armed, setArmed] = React.useState(-1);
  const [rejection, setRejection] = React.useState<{
    reason: TagRejection;
    tag: string;
    visible: boolean;
  } | null>(null);
  const [flashed, setFlashed] = React.useState<string | null>(null);
  const [announcement, setAnnouncement] = React.useState("");

  const inputRef = React.useRef<HTMLInputElement>(null);
  const uid = React.useId();
  const inputId = id ?? `${uid}-tag-input`;
  const hintId = `${uid}-tag-hint`;

  const armedIndex = armed >= tags.length ? -1 : armed;

  const emitRef = React.useRef(onValueChange);
  const checkRef = React.useRef(validate);
  React.useEffect(() => {
    emitRef.current = onValueChange;
    checkRef.current = validate;
  });

  const rejectTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (rejectTimer.current) clearTimeout(rejectTimer.current);
      if (flashTimer.current) clearTimeout(flashTimer.current);
    },
    [],
  );

  const dismiss = React.useCallback(() => {
    if (rejectTimer.current) clearTimeout(rejectTimer.current);
    rejectTimer.current = null;
    setRejection((prev) =>
      prev && prev.visible ? { ...prev, visible: false } : prev,
    );
  }, []);

  const refuse = React.useCallback((reason: TagRejection, tag: string) => {
    if (rejectTimer.current) clearTimeout(rejectTimer.current);
    setRejection({ reason, tag, visible: true });
    rejectTimer.current = setTimeout(() => {
      setRejection((prev) => (prev ? { ...prev, visible: false } : prev));
    }, 2400);

    setAnnouncement(
      reason === "duplicate"
        ? `${tag} is already in the list.`
        : `${tag} is not allowed here.`,
    );

    if (reason !== "duplicate") return;
    if (flashTimer.current) clearTimeout(flashTimer.current);
    setFlashed(tag);
    flashTimer.current = setTimeout(() => setFlashed(null), 460);
  }, []);

  const apply = React.useCallback(
    (next: string[]) => emitRef.current(next),
    [],
  );

  const add = React.useCallback(
    (raws: string[]) => {
      const next = [...tags];
      let added = 0;
      let failure: { reason: TagRejection; tag: string } | null = null;

      for (const raw of raws) {
        const candidate = cleanTag(raw);
        if (!candidate) continue;

        const twin = next.find(
          (t) => t.toLowerCase() === candidate.toLowerCase(),
        );
        if (twin) {
          failure = { reason: "duplicate", tag: twin };
          continue;
        }

        if (checkRef.current && !checkRef.current(candidate, next)) {
          failure = { reason: "invalid", tag: candidate };
          continue;
        }

        next.push(candidate);
        added += 1;
      }

      if (added > 0) {
        apply(next);
        setDraft("");
        setArmed(-1);
        dismiss();
        setAnnouncement(
          `${added === 1 ? next[next.length - 1] : `${added} tags`} added, ${next.length} total.`,
        );
      }

      if (failure) refuse(failure.reason, failure.tag);
      return added > 0;
    },
    [tags, apply, dismiss, refuse],
  );

  const removeAt = React.useCallback(
    (index: number) => {
      if (index < 0 || index >= tags.length) return;
      const gone = tags[index];
      const next = tags.filter((_, i) => i !== index);
      apply(next);
      setArmed(-1);
      dismiss();
      setAnnouncement(`${gone} removed, ${next.length} left.`);
    },
    [tags, apply, dismiss],
  );

  const arm = React.useCallback(
    (index: number) => {
      setArmed(index);
      setAnnouncement(
        `${tags[index]} selected, press Backspace again to remove it.`,
      );
    },
    [tags],
  );

  const message = !rejection
    ? ""
    : rejection.reason === "duplicate"
      ? `${rejection.tag} is already in the list`
      : `${rejection.tag} is not allowed here`;

  const showMessage = rejection?.visible === true;

  return (
    <div data-slot="combobox-tag-input" className={cn("w-full", className)}>
      <ul
        data-disabled={disabled || undefined}
        onPointerDown={(e) => {
          if (disabled || e.target !== e.currentTarget) return;
          e.preventDefault();
          inputRef.current?.focus();
        }}
        className="relative flex max-h-28 min-h-9 list-none flex-wrap items-center gap-1 overflow-y-auto overscroll-contain p-1.25 data-disabled:opacity-50 rounded-md border border-input bg-transparent bg-clip-padding shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:bg-input/30"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {tags.map((tag, index) => {
            const lit = armedIndex === index || flashed === tag;
            return (
              <motion.li
                key={tag}
                layout={reduced ? false : "position"}
                initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: NONE }
                    : { opacity: 0, scale: 0.9, transition: EXIT }
                }
                transition={reduced ? NONE : { default: CHIP, layout: CHIP }}
                data-lit={lit || undefined}
                className={CHIP_BOX}
              >
                <span className="truncate">{tag}</span>
                <button
                  type="button"
                  tabIndex={-1}
                  disabled={disabled}
                  aria-label={`Remove ${tag}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    removeAt(index);
                    inputRef.current?.focus();
                  }}
                  className={CHIP_REMOVE}
                >
                  <XIcon className="size-3" />
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>

        <motion.li
          layout={reduced ? false : "position"}
          transition={reduced ? NONE : CHIP}
          className="relative flex h-6 min-w-20 flex-1"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none invisible max-w-56 overflow-hidden px-1.25 text-sm whitespace-pre"
          >
            {draft || placeholder}
          </span>
          <InputPrimitive
            ref={inputRef}
            id={inputId}
            aria-label={ariaLabel}
            type="text"
            disabled={disabled}
            value={draft}
            aria-describedby={hintId}
            placeholder={placeholder}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
            onChange={(e) => {
              setDraft(e.target.value);
              setArmed(-1);
              dismiss();
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;

              if (e.key === "Enter" || separators.includes(e.key)) {
                e.preventDefault();
                add([draft]);
                return;
              }

              if (e.key === "Backspace" && draft === "") {
                e.preventDefault();
                if (e.repeat) return;
                if (armedIndex >= 0) removeAt(armedIndex);
                else if (tags.length > 0) arm(tags.length - 1);
                return;
              }

              if (e.key === "Delete" && armedIndex >= 0) {
                e.preventDefault();
                if (e.repeat) return;
                removeAt(armedIndex);
                return;
              }

              if (e.key === "ArrowLeft") {
                const start = e.currentTarget.selectionStart;
                const end = e.currentTarget.selectionEnd;
                if (start !== 0 || end !== 0 || tags.length === 0) return;
                e.preventDefault();
                arm(
                  armedIndex < 0
                    ? tags.length - 1
                    : Math.max(0, armedIndex - 1),
                );
                return;
              }

              if (e.key === "ArrowRight" && armedIndex >= 0) {
                e.preventDefault();
                if (armedIndex >= tags.length - 1) setArmed(-1);
                else arm(armedIndex + 1);
                return;
              }

              if (e.key === "Escape" && armedIndex >= 0) {
                e.preventDefault();
                setArmed(-1);
              }
            }}
            onPaste={(e) => {
              const text = e.clipboardData.getData("text");
              const pattern = tagSplitter(separators);
              if (!pattern.test(text)) return;
              e.preventDefault();
              add(text.split(pattern));
            }}
            onBlur={() => {
              setArmed(-1);
              if (draft.trim()) add([draft]);
            }}
            className="absolute inset-0 h-full w-full bg-transparent px-1.25 text-base text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed pointer-fine:text-sm"
          />
        </motion.li>
      </ul>

      <div className="mt-1.5 grid min-w-0">
        <motion.p
          id={hintId}
          initial={false}
          animate={{ opacity: showMessage ? 0 : 1 }}
          transition={reduced ? NONE : CROSSFADE}
          className="col-start-1 row-start-1 truncate text-xs text-muted-foreground"
        >
          {hint}
        </motion.p>
        <motion.p
          aria-hidden="true"
          initial={false}
          animate={{ opacity: showMessage ? 1 : 0 }}
          transition={reduced ? NONE : CROSSFADE}
          className="col-start-1 row-start-1 truncate text-xs font-medium text-foreground"
        >
          {message}
        </motion.p>
      </div>

      <span
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </span>
    </div>
  );
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTagInput,
  ComboboxTrigger,
  ComboboxValue,
};
