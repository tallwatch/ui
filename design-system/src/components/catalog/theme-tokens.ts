import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parse } from "postcss";

type Theme = "light" | "dark";
type Rgb = readonly [number, number, number];
type Color = { rgb: Rgb; alpha: number };

/** The theme file's own values, so the page can't drift from what ships. */
export async function readTheme() {
  const css = await readFile(resolve(process.cwd(), "../src/lib/theme.css"), "utf8");
  const light = new Map<string, string>();
  const dark = new Map<string, string>();
  const classes = new Set<string>();
  const root = parse(css);
  root.walkRules((rule) => {
    const tokens = rule.selector === ":root" ? light : rule.selector === ".dark" ? dark : null;
    if (tokens) rule.walkDecls((declaration) => void tokens.set(declaration.prop, declaration.value));
  });
  root.walkAtRules("theme", (rule) => {
    rule.walkDecls(/^--(text-)?color-/, (declaration) => void classes.add(declaration.value));
  });
  return { light, dark: new Map([...light, ...dark]), classes };
}

function parseColor(tokens: Map<string, string>, token: string): Color {
  const value = tokens.get(`--${token}`) ?? "";
  const alias = value.match(/^var\(--([\w-]+)\)$/);
  if (alias) return parseColor(tokens, alias[1]);
  const parts = value.match(/^oklch\(([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+)%)?\)$/);
  if (!parts) throw new Error(`--${token} is not an oklch color: ${value}`);
  const [lightness, chroma, hue] = parts.slice(1, 4).map(Number);
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  const rgb = linear.map((channel) => {
    const clipped = Math.min(1, Math.max(0, channel));
    return clipped <= 0.0031308 ? 12.92 * clipped : 1.055 * clipped ** (1 / 2.4) - 0.055;
  });
  return { rgb: [rgb[0], rgb[1], rgb[2]], alpha: parts[4] ? Number(parts[4]) / 100 : 1 };
}

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast of the first color over the rest, each written as a class is: `status-up/12`. */
export function contrast(tokens: Map<string, string>, front: string, ...under: string[]): number {
  const layers = under.toReversed().reduce<Rgb>((below, name) => paint(tokens, name, below), [1, 1, 1]);
  const [high, low] = [luminance(paint(tokens, front, layers)), luminance(layers)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

function paint(tokens: Map<string, string>, name: string, below: Rgb): Rgb {
  const [token, percent] = name.split("/");
  const { rgb, alpha } = parseColor(tokens, token);
  const opacity = percent ? alpha * (Number(percent) / 100) : alpha;
  const mix = (i: 0 | 1 | 2) => rgb[i] * opacity + below[i] * (1 - opacity);
  return [mix(0), mix(1), mix(2)];
}

export type ContrastPair = {
  pair: string;
  where: string;
  floor: 4.5 | 3;
  // Every pairing the row covers, front color first; the row shows the lowest of them.
  layers: readonly (readonly [front: string, ...under: string[]])[];
  darkLayers?: readonly (readonly [front: string, ...under: string[]])[];
  gap?: string;
};

export function lowestContrast(row: ContrastPair, theme: Theme, tokens: Map<string, string>) {
  const layers = theme === "dark" ? (row.darkLayers ?? row.layers) : row.layers;
  return Math.min(...layers.map(([front, ...under]) => contrast(tokens, front, ...under)));
}
