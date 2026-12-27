import type { Page } from "../registry.ts";

export const GET_STARTED: readonly Page[] = [
  {
    slug: "install",
    name: "Install",
    purpose: "Add any Tallwatch UI component to a shadcn project with one command, with the theme, icons and hooks it needs.",
    lead: "Add components to a project with shadcn and Tailwind CSS 4, one command each.",
  },
  {
    slug: "how-it-works",
    name: "How it works",
    purpose: "One component per concept, role tokens for color, props for the look, one icon set, and a registry built from the source.",
    lead: "What to know before you change a component or add one.",
  },
  {
    slug: "for-agents",
    name: "For agents",
    purpose: "Every Tallwatch UI page as plain text at /llms.txt, a note for AGENTS.md, and the lint that checks the result.",
    lead: "Plain text pages, a note for AGENTS.md, and lint rules for code that an agent writes.",
  },
];
