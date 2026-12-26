import assert from "node:assert/strict";
import { test } from "node:test";
import { cn } from "../src/lib/cn.ts";

test("cn keeps a text size next to a text colour", () => {
  assert.equal(cn("text-sm", "text-muted-foreground"), "text-sm text-muted-foreground");
  assert.equal(cn("text-sm", "text-status-down"), "text-sm text-status-down");
});

test("cn lets the last text size win", () => {
  assert.equal(cn("text-sm", "text-xs"), "text-xs");
});
