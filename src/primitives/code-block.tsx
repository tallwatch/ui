"use client"

import * as React from "react"
import { cn } from "@tallwatch/ui/lib/cn"

import { CopyButton } from "@tallwatch/ui/primitives/copy-button"
import { useHighlightedCode } from "@tallwatch/ui/hooks/use-highlighted-code"

function CodeBlock({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "default" | "embedded" | "destructive"
  size?: "default" | "sm"
}) {
  return (
    <div
      data-slot="code-block"
      data-variant={variant}
      data-size={size}
      className={cn(
        "group/code-block flex w-full min-w-0 gap-1 rounded-lg bg-accent p-1 text-foreground in-data-[slot=accordion-content]:bg-foreground/6 has-data-[slot=code-block-header]:flex-col data-[variant=embedded]:gap-0 data-[variant=embedded]:rounded-none data-[variant=embedded]:bg-muted data-[variant=embedded]:p-0 data-[variant=destructive]:border data-[variant=destructive]:border-destructive/30 data-[variant=destructive]:text-destructive dark:data-[variant=destructive]:border-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-header"
      className={cn(
        "flex min-h-7 min-w-0 shrink-0 items-center gap-2 ps-3 pe-0.5 group-data-[variant=embedded]/code-block:ps-5 group-data-[variant=embedded]/code-block:pe-0 group-data-[variant=embedded]/code-block:pt-3",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-title"
      className={cn(
        "min-w-0 truncate text-sm text-foreground/70 group-data-[size=sm]/code-block:text-xs group-data-[variant=destructive]/code-block:text-destructive [&>svg]:me-1.5 [&>svg]:inline-block [&>svg]:size-4 [&>svg]:align-text-bottom",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn(
        "ms-auto flex max-h-10 shrink-0 items-center gap-1 px-0.5 text-foreground/70 group-data-[variant=embedded]/code-block:max-h-12 group-data-[variant=embedded]/code-block:pe-3",
        className
      )}
      {...props}
    />
  )
}

function CodeBlockContent({
  className,
  children,
  wrap = false,
  lineNumbers = false,
  ...props
}: React.ComponentProps<"pre"> & {
  wrap?: boolean
  lineNumbers?: boolean
}) {
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={lineNumbers || undefined}
      dir="ltr"
      role="group"
      aria-label="Code"
      tabIndex={0}
      className={cn(
        "min-h-0 min-w-0 flex-1 overflow-auto rounded-md bg-card px-3 py-2 text-start font-mono text-sm leading-6 shadow-xs ring-1 ring-border outline-none [scrollbar-width:thin] focus-visible:ring-3 focus-visible:ring-ring/50 group-data-[size=sm]/code-block:text-xs group-data-[size=sm]/code-block:leading-5 data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap group-data-[variant=embedded]/code-block:rounded-none group-data-[variant=embedded]/code-block:bg-transparent group-data-[variant=embedded]/code-block:px-5 group-data-[variant=embedded]/code-block:py-3 group-data-[variant=embedded]/code-block:shadow-none group-data-[variant=embedded]/code-block:not-focus-visible:ring-0 group-data-[variant=embedded]/code-block:ring-inset",
        className
      )}
      {...props}
    >
      <code
        data-slot="code-block-code"
        className="grid min-h-lh min-w-max content-start [counter-reset:line] in-data-numbered:grid-cols-auto-fr in-data-wrap:min-w-0"
      >
        {children}
      </code>
    </pre>
  )
}

function CodeBlockLine({ children }: { children?: React.ReactNode }) {
  const empty = !children || (Array.isArray(children) && children.length === 0)

  return (
    <span
      data-slot="code-block-line"
      className="block min-w-0 before:min-w-5 before:text-end before:text-muted-foreground before:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-4 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)_/_'']"
    >
      <span className="min-w-0">{empty ? "\n" : children}</span>
    </span>
  )
}

const MAX_HEIGHT = { sm: "max-h-64", lg: "max-h-160", parent: "min-h-0", none: "" } as const

function CodeView({
  code,
  title,
  language = "json",
  variant = "default",
  size,
  wrap,
  lineNumbers = false,
  copyable = true,
  maxHeight = "lg",
}: {
  code: string
  title?: string
  language?: string
  variant?: React.ComponentProps<typeof CodeBlock>["variant"]
  size?: React.ComponentProps<typeof CodeBlock>["size"]
  wrap?: boolean
  lineNumbers?: boolean
  copyable?: boolean
  maxHeight?: keyof typeof MAX_HEIGHT
}) {
  const lines = useHighlightedCode(code, language)
  const actions = copyable ? (
    <CodeBlockActions>
      <CopyButton value={code} variant="ghost" size="icon-xs" aria-label="Copy" />
    </CodeBlockActions>
  ) : null
  // Beside several lines the button would leave an empty strip down the side.
  const header = title || (copyable && code.trimEnd().includes("\n"))

  return (
    <CodeBlock variant={variant} size={size} className={MAX_HEIGHT[maxHeight]}>
      {header ? (
        <CodeBlockHeader>
          {title ? <CodeBlockTitle>{title}</CodeBlockTitle> : null}
          {actions}
        </CodeBlockHeader>
      ) : null}
      <CodeBlockContent wrap={wrap} lineNumbers={lineNumbers}>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
      {header ? null : actions}
    </CodeBlock>
  )
}

function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return (
    <code
      data-slot="inline-code"
      className={cn("rounded-sm bg-card px-1 py-px font-mono text-xs text-foreground ring-1 ring-border", className)}
      {...props}
    />
  )
}

export {
  InlineCode,
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockLine,
  CodeView,
}
