import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { buildRegistry } from "../registry/build.mts";

let out: string;
let items: Map<string, Record<string, unknown>>;

before(async () => {
  out = await mkdtemp(path.join(tmpdir(), "tw-registry-"));
  items = await buildRegistry(out);
});
after(() => rm(out, { recursive: true, force: true }));

async function item(name: string) {
  return JSON.parse(await readFile(path.join(out, `${name}.json`), "utf8"));
}

test("every primitive is an item, and brings our tokens but never the whole theme", async () => {
  assert.ok(items.size > 60, `${items.size} items`);
  const button = await item("button");
  assert.equal(button.type, "registry:ui");
  assert.equal(button.files[0].path, "components/ui/button.tsx");
  assert.ok(button.registryDependencies.includes("https://ui.tallwatch.com/r/tokens.json"));
  for (const name of items.keys()) {
    const deps = (await item(name)).registryDependencies ?? [];
    assert.ok(!deps.includes("https://ui.tallwatch.com/r/theme.json"), `${name} would replace the project's theme`);
  }
  assert.ok(button.registryDependencies.includes("utils"));
  assert.ok(button.dependencies.includes("class-variance-authority@^0.7.1"), button.dependencies.join());
});

test("imports point at the consumer's aliases, never at this package", async () => {
  for (const name of items.keys()) {
    const files = (await item(name)).files ?? [];
    for (const file of files) {
      assert.ok(!file.content.includes("@tallwatch/ui"), `${name} still imports @tallwatch/ui`);
    }
  }
  const button = await item("button");
  assert.match(button.files[0].content, /from "@\/lib\/utils"/);
  const track = await item("uptime-track");
  assert.match(track.files[0].content, /from "@\/lib\/uptime-days"/);
  assert.ok(track.registryDependencies.includes("https://ui.tallwatch.com/r/lib-uptime-days.json"));
  assert.equal((await item("lib-uptime-days")).files[0].path, "lib/uptime-days.ts");
  const mobile = await item("use-mobile");
  assert.equal(mobile.type, "registry:hook");
  assert.match(mobile.files[0].content, /from "@\/hooks\/use-media-query"/);
  assert.ok(mobile.registryDependencies.includes("https://ui.tallwatch.com/r/use-media-query.json"));
});

test("every registry dependency names an item that was written", async () => {
  for (const name of items.keys()) {
    for (const dep of (await item(name)).registryDependencies ?? []) {
      if (dep === "utils") continue;
      const file = path.join(out, dep.slice("https://ui.tallwatch.com/r/".length));
      assert.ok(existsSync(file), `${name} needs ${dep}`);
    }
  }
});

test("the tokens leave every name of a shadcn theme alone", async () => {
  const { cssVars, css } = await item("tokens");
  assert.equal(css, undefined);
  assert.match(cssVars.light["status-up"], /^oklch/);
  assert.equal(cssVars.theme["spacing-sheet"], "80dvh");
  const names = Object.values(cssVars as Record<string, object>).flatMap((side) => Object.keys(side));
  assert.deepEqual(names.filter((n) => !/status|solar|grid|spacing/.test(n)), []);
  for (const side of Object.values(cssVars as Record<string, Record<string, string>>)) {
    for (const value of Object.values(side)) {
      const [, used] = /var\(--([\w-]+)/.exec(value) ?? [];
      assert.ok(!used || used in cssVars.light, `${value} needs a token the project may not have`);
    }
  }
});

test("the theme carries the tokens and the base layer", async () => {
  const theme = await item("theme");
  assert.equal(theme.type, "registry:theme");
  assert.equal(theme.cssVars.theme["color-status-up"], "var(--status-up)");
  assert.equal(theme.cssVars.theme["radius-md"], "0.375rem");
  assert.match(theme.cssVars.light.background, /^oklch/);
  assert.notEqual(theme.cssVars.light["status-up"], theme.cssVars.dark["status-up"]);
  assert.deepEqual(theme.css['@import "@fontsource-variable/paper-mono"'], {});
  assert.equal(theme.css["@layer base"].body["@apply bg-background text-foreground antialiased"] !== undefined, true);
  assert.ok(theme.dependencies[0].startsWith("@fontsource-variable/paper-mono@"));
});
