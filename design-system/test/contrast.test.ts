import assert from "node:assert/strict";
import { test } from "node:test";
import { COLOR_GROUPS } from "../src/components/catalog/foundation-colors-rows.ts";
import { CONTRAST_PAIRS } from "../src/components/catalog/foundation-contrast.ts";
import { contrast, lowestContrast, readTheme } from "../src/components/catalog/theme-tokens.ts";

const { light, dark, classes } = await readTheme();

test("contrast follows WCAG: white on black is 21, a color on itself is 1", () => {
  const tokens = new Map([
    ["--ink", "oklch(0 0 0)"],
    ["--paper", "oklch(1 0 0)"],
  ]);
  assert.equal(contrast(tokens, "paper", "ink").toFixed(2), "21.00");
  assert.equal(contrast(tokens, "ink", "ink").toFixed(2), "1.00");
  // Half black over white is sRGB 50% gray.
  assert.equal(contrast(tokens, "ink/50", "paper").toFixed(2), "3.98");
});

test("a pair below its floor says what carries it, and one above it does not", () => {
  const problems = CONTRAST_PAIRS.filter((row) => {
    const passes = [lowestContrast(row, "light", light), lowestContrast(row, "dark", dark)].every((r) => r >= row.floor);
    return passes === Boolean(row.gap);
  }).map((row) => row.pair);
  assert.deepEqual(problems, [], "fix the token, or write or remove its gap in foundation-contrast.ts");
});

test("every token on the Colors page exists and has a class", () => {
  const names = Object.values(COLOR_GROUPS).flat().map(([name]) => name);
  assert.deepEqual(names.filter((name) => !light.has(`--${name}`) || !classes.has(`var(--${name})`)), []);
});
