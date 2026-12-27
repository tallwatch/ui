import { readFile } from "node:fs/promises";

type CssValue = string | { [key: string]: CssValue };

/** One block body into declarations and nested rules; comments must already be gone. */
function parseBlock(src: string): Record<string, CssValue> {
  const out: Record<string, CssValue> = {};
  let i = 0;
  while (i < src.length) {
    const semi = src.indexOf(";", i);
    const brace = src.indexOf("{", i);
    if (brace !== -1 && (semi === -1 || brace < semi)) {
      const head = src.slice(i, brace).trim();
      let depth = 1;
      let j = brace + 1;
      while (depth > 0 && j < src.length) {
        if (src[j] === "{") depth++;
        else if (src[j] === "}") depth--;
        j++;
      }
      out[head] = parseBlock(src.slice(brace + 1, j - 1));
      i = j;
      continue;
    }
    const end = semi === -1 ? src.length : semi;
    const statement = src.slice(i, end).trim();
    i = end + 1;
    if (!statement) continue;
    if (statement.startsWith("@")) {
      out[statement] = {};
      continue;
    }
    const colon = statement.indexOf(":");
    out[statement.slice(0, colon).trim()] = statement.slice(colon + 1).trim();
  }
  return out;
}

function vars(block: CssValue | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(block ?? {})) {
    if (typeof value === "string") out[key.replace(/^--/, "")] = value;
  }
  return out;
}

// `shadcn init` writes its own scale over Tailwind's; these are Tailwind's, which the components are drawn for.
const RADIUS = {
  "radius-sm": "0.25rem",
  "radius-md": "0.375rem",
  "radius-lg": "0.5rem",
  "radius-xl": "0.75rem",
  "radius-2xl": "1rem",
  "radius-3xl": "1.5rem",
  "radius-4xl": "2rem",
};

/** theme.css as a shadcn theme item: tokens as cssVars, everything else (imports, utilities, base layer) as css. */
export async function themeItem(cssPath: string, dependencies: string[]) {
  const css = (await readFile(cssPath, "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
  const { "@theme inline": theme, ":root": light, ".dark": dark, ...rest } = parseBlock(css);
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "theme",
    type: "registry:theme",
    title: "Theme",
    description: "Tallwatch's colour and status tokens, base layer and the Paper Mono import.",
    dependencies,
    cssVars: { theme: { ...vars(theme), ...RADIUS }, light: vars(light), dark: vars(dark) },
    css: rest,
  };
}
