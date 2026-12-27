import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { CATALOG, PAGES } from "../src/components/catalog/registry.ts";

const ROOT = join(import.meta.dirname, "../../../..");
const documented = new Set(CATALOG.flatMap((entry) => entry.sources));

const tsxIn = (dir: string) =>
  readdirSync(join(ROOT, dir))
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => `${dir}/${f}`);

function walkFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

// Kept out of the catalog on purpose: the app shell is the sidebar's only real example.
const NOT_CATALOGUED = new Set(["packages/ui/src/primitives/sidebar.tsx"]);

test("every ui component and hook file has a catalog entry", () => {
  const hooks = readdirSync(join(ROOT, "packages/ui/src/hooks")).map((f) => `packages/ui/src/hooks/${f}`);
  const files = [...tsxIn("packages/ui/src/primitives"), ...tsxIn("packages/ui/src"), ...hooks];
  const missing = files.filter((f) => !documented.has(f) && !NOT_CATALOGUED.has(f));
  assert.deepEqual(missing, [], "add these to packages/ui/design-system/src/components/catalog/registry-*.ts");
});

test("catalog sources exist and slugs are unique", () => {
  const gone = [...documented].filter((f) => !existsSync(join(ROOT, f)));
  assert.deepEqual(gone, []);
  const slugs = PAGES.map((entry) => entry.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("every lead fits a meta description", () => {
  assert.deepEqual(PAGES.filter((page) => page.purpose.length > 160).map((page) => page.slug), []);
});

test("design-system docs contain no emojis, symbol shorthand, or ASCII arrows", () => {
  const files = [
    ...walkFiles(join(ROOT, "packages/ui/design-system/src/components/catalog")),
    ...walkFiles(join(ROOT, "packages/ui/design-system/content")),
    join(ROOT, "design/design-system.md"),
  ];
  const emojiRe = /[\p{Extended_Pictographic}\u2600-\u27BF]/u;
  const nonAsciiSymbolRe = /(?:(?!\p{Letter})\P{ASCII})/u;
  const asciiArrowRe = /(?:->|<-)/;

  const violations: string[] = [];
  for (const file of files) {
    const rel = file.slice(ROOT.length + 1);
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((text, index) => {
      const line = text.replace(/[\u2500-\u257F]/g, ""); // the lines of a composition tree
      const match =
        line.match(emojiRe) ?? line.match(nonAsciiSymbolRe) ?? line.match(asciiArrowRe);
      if (match) {
        violations.push(`${rel}:${index + 1} (${JSON.stringify(match[0])})`);
      }
    });
  }
  assert.deepEqual(violations, []);
});
