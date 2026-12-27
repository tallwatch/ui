import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { PAGES } from "../src/components/catalog/registry.ts";
import { OG_CAPTION_MAX, ogCaption } from "../src/components/seo/og-caption.ts";

test("every page's share image has a caption of at most two lines", () => {
  for (const page of PAGES) {
    const caption = ogCaption(page);
    assert.ok(caption.length >= 24 && caption.length <= OG_CAPTION_MAX && caption.endsWith("."), `${page.slug}: ${caption}`);
  }
});

test("every share picture belongs to a page", () => {
  const slugs = new Set(PAGES.map(({ slug }) => slug));
  const pictures = readdirSync(new URL("../og/", import.meta.url));
  assert.deepEqual(pictures.filter((file) => !slugs.has(file.replace(/\.png$/, ""))), []);
});
