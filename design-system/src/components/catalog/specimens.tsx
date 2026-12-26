import type { ComponentType } from "react";
import type { CatalogEntry } from "./registry";

const FOUNDATIONS: Record<string, () => Promise<ComponentType>> = {
  typography: () => import("./specimen-type-scale").then((m) => m.SpecimenTypeScale),
  elevation: () => import("./specimen-foundations").then((m) => m.SpecimenFoundations),
  colors: () => import("./foundation-colors").then((m) => m.FoundationColors),
  motion: () => import("./foundation-tokens").then((m) => m.FoundationMotion),
};

// Every component page is specimens/<slug>.tsx; the coverage test checks each one exists.
export async function loadSpecimen({ slug }: CatalogEntry): Promise<ComponentType> {
  return FOUNDATIONS[slug]?.() ?? (await import(`./specimens/${slug}.tsx`)).default;
}
