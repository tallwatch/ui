import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { CATALOG, COMPONENTS } from "../src/components/catalog/registry.ts";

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

test("every ui component file has a catalog entry", () => {
  const files = [...tsxIn("packages/ui/src/primitives"), ...tsxIn("packages/ui/src")];
  const missing = files.filter((f) => !documented.has(f) && !NOT_CATALOGUED.has(f));
  assert.deepEqual(missing, [], "add these to packages/ui/design-system/src/components/catalog/registry-*.ts");
});

test("catalog sources exist and slugs are unique", () => {
  const gone = [...documented].filter((f) => !existsSync(join(ROOT, f)));
  assert.deepEqual(gone, []);
  const slugs = CATALOG.map((entry) => entry.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("every lead fits a meta description and every page lists best practices", () => {
  const problems = CATALOG.flatMap((entry) => [
    ...(entry.purpose.length > 160 ? [`${entry.slug}: lead is over 160 characters`] : []),
    ...(entry.practices.length < 2 || entry.practices.length > 5
      ? [`${entry.slug}: give two to five best practices`]
      : []),
  ]);
  assert.deepEqual(problems, []);
});

test("every component says when to use it and what to use instead", () => {
  const slugs = new Set(COMPONENTS.map((entry) => entry.slug));
  const problems = COMPONENTS.flatMap((entry) => [
    ...(entry.use ? [] : [`${entry.slug}: say when to use it`]),
    ...(entry.instead?.length ? [] : [`${entry.slug}: name at least one component to use instead`]),
    ...(entry.instead ?? [])
      .filter((other) => other.slug === entry.slug || !slugs.has(other.slug))
      .map((other) => `${entry.slug}: ${other.slug} is not another component`),
  ]);
  assert.deepEqual(problems, []);
});

const SPECIMENS = join(ROOT, "packages/ui/design-system/src/components/catalog/specimens");

test("every component has a specimen file", () => {
  const noFile = COMPONENTS.filter(({ slug }) => !existsSync(join(SPECIMENS, `${slug}.tsx`)));
  assert.deepEqual(noFile.map(({ slug }) => slug), [], "create specimens/<slug>.tsx");
});

test("design-system docs contain no emojis, symbol shorthand, or ASCII arrows", () => {
  const files = [
    ...walkFiles(join(ROOT, "packages/ui/design-system/src/components/catalog")),
    join(ROOT, "design/design-system.md"),
  ];
  const emojiRe = /[\p{Extended_Pictographic}\u2600-\u27BF]/u;
  const nonAsciiSymbolRe = /(?:(?!\p{Letter})\P{ASCII})/u;
  const asciiArrowRe = /(?:->|<-)/;

  const violations: string[] = [];
  for (const file of files) {
    const rel = file.slice(ROOT.length + 1);
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, index) => {
      const match =
        line.match(emojiRe) ?? line.match(nonAsciiSymbolRe) ?? line.match(asciiArrowRe);
      if (match) {
        violations.push(`${rel}:${index + 1} (${JSON.stringify(match[0])})`);
      }
    });
  }
  assert.deepEqual(violations, []);
});

function specimenSectionAttrs(source: string): string[] {
  const attrs: string[] = [];
  const openRe = /<SpecimenSection\b/g;
  for (const m of source.matchAll(openRe)) {
    let i = m.index + m[0].length;
    let depth = 0;
    let quote: string | null = null;
    while (i < source.length) {
      const ch = source[i];
      if (quote) {
        if (ch === "\\" ) i++;
        else if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
      } else if (ch === "{") {
        depth++;
      } else if (ch === "}") {
        depth = Math.max(0, depth - 1);
      } else if (ch === ">" && depth === 0) {
        attrs.push(source.slice(m.index, i + 1));
        break;
      }
      i++;
    }
  }
  return attrs;
}

test("every example shows its code", () => {
  const missing = walkFiles(SPECIMENS).flatMap((file) =>
    specimenSectionAttrs(readFileSync(file, "utf8"))
      .filter((tag) => !/\bcode=/.test(tag))
      .map((tag) => `${file}: ${tag.slice(0, 80)}`),
  );
  assert.deepEqual(missing, []);
});
