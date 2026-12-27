import type { ReactNode } from "react";
import { OnThisPage } from "./on-this-page";

export const headingId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Docs use the app's own type roles, so every page reads at the size it ships at.
export function DocsPage({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-5xl justify-center px-6 pt-14 pb-24 md:px-10">
      <article className="flex w-full max-w-172 min-w-0 flex-col gap-8">{children}</article>
      <div className="ms-10 hidden w-44 shrink-0 xl:block">
        <OnThisPage />
      </div>
    </div>
  );
}

export function DocsHeader({ title, lead, action }: { title: string; lead: ReactNode; action?: ReactNode }) {
  return (
    <header className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        {action}
      </div>
      <p className="max-w-prose text-pretty text-muted-foreground">{lead}</p>
    </header>
  );
}
