import type { ReactNode } from "react";

// Docs use the app's own type roles, so every page reads at the size it ships at.
export function DocsPage({ children }: { children: ReactNode }) {
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-14 px-6 pt-14 pb-24 md:px-10">
      {children}
    </article>
  );
}

export function DocsHeader({
  title,
  lead,
}: {
  title: string;
  lead: ReactNode;
}) {
  return (
    <header className="flex max-w-2xl flex-col gap-2">
      <h1 className="text-xl font-semibold">{title}</h1>
      <DocsText>{lead}</DocsText>
    </header>
  );
}

export function DocsSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        {description ? <DocsText>{description}</DocsText> : null}
      </div>
      {children}
    </section>
  );
}

function DocsText({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground">{children}</p>;
}

export function RuleList({
  rules,
}: {
  rules: readonly { lead?: string; body: string }[];
}) {
  return (
    <ol className="space-y-3">
      {rules.map((rule, i) => (
        <li key={`${i}-${rule.body}`} className="flex gap-3 text-sm">
          <span className="shrink-0 text-muted-foreground">{i + 1}.</span>

          <p className="min-w-0 text-foreground">
            {rule.lead && <span className="font-medium">{rule.lead} </span>}
            <span className="text-muted-foreground">{rule.body}</span>
          </p>
        </li>
      ))}
    </ol>
  );
}
