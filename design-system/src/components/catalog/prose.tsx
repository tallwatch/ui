/** Inline code. A short name stays on one line, or `--border` breaks after its first dash. */
export function InlineCode({ children }: { children: string }) {
  return <code className={children.length <= 24 ? "whitespace-nowrap" : undefined}>{children}</code>;
}

/** Plain text where backticks mark code. */
export function Prose({ children }: { children: string }) {
  return children.split("`").map((text, i) => (i % 2 ? <InlineCode key={i}>{text}</InlineCode> : text));
}
