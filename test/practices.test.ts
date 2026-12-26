import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";

const PACKAGE = resolve(import.meta.dirname, "..");
// The script itself, run with node: Windows cannot spawn the .bin shim.
const OXLINT = resolve(PACKAGE, "../../node_modules/oxlint/bin/oxlint");

const CASES: Record<string, { bad: string[]; good: string[] }> = {
  "button-name": {
    bad: [
      `<Button size="icon"><Icon icon={X} /></Button>`,
      `<Button><Icon icon={X} /><span className="hidden sm:inline">Delete</span></Button>`,
    ],
    good: [
      `<Button aria-label="Close"><Icon icon={X} /></Button>`,
      `<Button><Icon icon={X} />Delete</Button>`,
      `<Tip render={<Button size="icon" />}>Close</Tip>`,
    ],
  },
  "action-button": {
    bad: [`<Button>Retry</Button>`, `<Button><Spinner /> Saving</Button>`],
    good: [`<ActionButton state="idle">Retry</ActionButton>`],
  },
  "button-title": { bad: [`<Button title="Why">Save</Button>`], good: [`<Button>Save</Button>`] },
  "alert-icon": {
    bad: [`<Alert variant="warning"><Icon icon={X} /><AlertTitle>x</AlertTitle></Alert>`],
    good: [`<Alert variant="warning"><AlertTitle>x</AlertTitle></Alert>`, `<Alert><Icon icon={X} /><AlertTitle>x</AlertTitle></Alert>`],
  },
  "control-label": {
    bad: [`<Switch checked />`],
    good: [`<Switch id="a" />`, `<FieldLabel><Switch /></FieldLabel>`, `<Switch {...props} />`],
  },
  "confirm-dialog": { bad: [`<AlertDialogContent>x</AlertDialogContent>`], good: [`<ConfirmDialog />`] },
  "error-toast": {
    bad: [`<a onClick={() => toast.error(extractErrorMessage(err))}>x</a>`],
    good: [`<a onClick={() => toast.error("Couldn't save the monitor")}>x</a>`],
  },
  "real-plural": { bad: [`<p>3 monitor${"(s)"}</p>`], good: [`<p>{update((s) => s)}</p>`] },
};

function lint(rule: string, jsx: string): number {
  const root = mkdtempSync(join(tmpdir(), "practices-"));
  const config = join(root, "oxlintrc.json");
  writeFileSync(
    config,
    JSON.stringify({
      categories: { correctness: "off" },
      jsPlugins: [join(PACKAGE, "lint/practices.ts")],
      rules: { [`practices/${rule}`]: "error" },
    }),
  );
  const dir = join(root, "apps/web/src");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "case.tsx");
  writeFileSync(file, `export const x = ${jsx};\n`);
  const run = spawnSync(process.execPath, [OXLINT, "-c", config, "-f", "json", file], { encoding: "utf8" });
  return JSON.parse(run.stdout).diagnostics.length;
}

for (const [rule, { bad, good }] of Object.entries(CASES)) {
  test(`practices/${rule}`, () => {
    for (const jsx of bad) assert.equal(lint(rule, jsx), 1, jsx);
    for (const jsx of good) assert.equal(lint(rule, jsx), 0, jsx);
  });
}
