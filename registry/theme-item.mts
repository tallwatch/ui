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

// Names no shadcn theme has, so adding a component never changes a colour, corner or font the project set.
const OURS = /^(color-status|status|solar|grid|spacing)-/;

const ours = (tokens: Record<string, string>) =>
  Object.fromEntries(Object.entries(tokens).filter(([name]) => OURS.test(name)));

/** theme.css as two shadcn theme items: the whole theme, and only the tokens every component may count on. */
export async function themeItems(cssPath: string, dependencies: string[]) {
  const css = (await readFile(cssPath, "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
  const { "@theme inline": theme, ":root": light, ".dark": dark, ...rest } = parseBlock(css);
  const $schema = "https://ui.shadcn.com/schema/registry-item.json";
  const tokens = {
    $schema,
    name: "tokens",
    type: "registry:theme",
    title: "Tokens",
    description: "The status colours and layout values the components need on top of a shadcn theme.",
    cssVars: { theme: ours(vars(theme)), light: ours(vars(light)), dark: ours(vars(dark)) },
  };
  const full = {
    $schema,
    name: "theme",
    type: "registry:theme",
    title: "Theme",
    description: "Tallwatch's colour and status tokens, base layer and the Paper Mono import.",
    dependencies,
    cssVars: { theme: { ...vars(theme), ...RADIUS }, light: vars(light), dark: vars(dark) },
    css: rest,
  };
  return [full, tokens];
}
