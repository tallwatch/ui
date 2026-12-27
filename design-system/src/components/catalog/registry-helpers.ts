import type { CatalogEntry } from "./registry.ts";

type Doc = {
  name: string;
  purpose: string;
  extraSources?: readonly string[];
};

export const primitive = (file: string, doc: Doc): CatalogEntry => ({
  ...doc,
  slug: file,
  sources: [`packages/ui/src/primitives/${file}.tsx`, ...(doc.extraSources ?? [])],
});
