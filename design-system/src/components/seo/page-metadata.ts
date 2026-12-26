import type { Metadata } from "next";

export const SITE_URL = "https://ui.tallwatch.com";
export const SITE_NAME = "Tallwatch UI";
export const SITE_TITLE = "Tallwatch UI: the design system behind Tallwatch";
export const SITE_DESCRIPTION =
  "The React components and design tokens Tallwatch uptime monitoring is built from, shown live with their code. Built on shadcn/ui and Base UI.";

// Next merges metadata shallowly, so each page sends a whole openGraph object, not just its title.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: title ? `${title} | ${SITE_NAME}` : SITE_TITLE,
      description,
    },
  };
}
