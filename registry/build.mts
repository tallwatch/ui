import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CATALOG } from "../design-system/src/components/catalog/registry.ts";
import { themeItems } from "./theme-item.mts";

const PKG = fileURLToPath(new URL("../", import.meta.url));
// REGISTRY_BASE lets a local server stand in for ui.tallwatch.com when testing an install.
const BASE = process.env.REGISTRY_BASE ?? "https://ui.tallwatch.com/r";
const SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const IMPORT = /(?:from\s+|import\s*\(\s*)"([^"]+)"/g;

type Item = { name: string; type: string; src: string; out: string; alias: string };

/** Where a source file lands in a consumer's project: the three folders shadcn places itself. */
function itemOf(src: string): Item {
  const rel = path.relative(PKG, src).replace(/\\/g, "/");
  const file = path.basename(src);
  const name = file.replace(/\.tsx?$/, "");
  if (rel.startsWith("src/hooks/")) {
    return { name, type: "registry:hook", src, out: `hooks/${file}`, alias: `@/hooks/${name}` };
  }
  if (rel.startsWith("src/lib/")) {
    // lib-: a primitive may share its name with its helper file (uptime-track).
    return { name: `lib-${name}`, type: "registry:lib", src, out: `lib/${file}`, alias: `@/lib/${name}` };
  }
  const uiName = rel === "src/icons/solar-icons.tsx" ? "icons" : name;
  return {
    name: uiName,
    type: "registry:ui",
    src,
    out: `components/ui/${uiName}.tsx`,
    alias: `@/components/ui/${uiName}`,
  };
}

function sourceOf(spec: string, from: string): string {
  const base = spec.startsWith(".")
    ? path.resolve(path.dirname(from), spec)
    : spec === "@tallwatch/ui/icons"
      ? path.join(PKG, "src/icons/solar-icons")
      : path.join(PKG, "src", spec.slice("@tallwatch/ui/".length));
  const found = ["", ".ts", ".tsx"].map((ext) => base + ext).find((p) => existsSync(p));
  if (!found) throw new Error(`${from} imports ${spec}, which is not in packages/ui/src`);
  return found;
}

function packageOf(spec: string): string {
  const parts = spec.split("/");
  return spec.startsWith("@") ? `${parts[0]}/${parts[1]}` : parts[0];
}

function titleOf(name: string): string {
  const words = name.replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Every primitive, and whatever it reaches inside the package, as shadcn registry items under outDir. */
export async function buildRegistry(outDir: string) {
  const pkg = JSON.parse(await readFile(path.join(PKG, "package.json"), "utf8"));
  const pinned = (name: string) =>
    pkg.dependencies[name] ? `${name}@${pkg.dependencies[name]}` : name;
  const primitives = path.join(PKG, "src/primitives");
  const hooks = path.join(PKG, "src/hooks");
  const filesIn = async (dir: string) => (await readdir(dir)).map((f) => path.join(dir, f));
  const queue = [...(await filesIn(primitives)), ...(await filesIn(hooks))];
  const items = new Map<string, Record<string, unknown>>();
  const sources = new Map<string, string>();
  const purpose = new Map(CATALOG.map((entry) => [entry.slug, entry.purpose]));
  const tokensUrl = `${BASE}/tokens.json`;
  while (queue.length) {
    const src = queue.shift() as string;
    const item = itemOf(src);
    const taken = sources.get(item.name);
    if (taken === src) continue;
    if (taken) throw new Error(`${item.name}: both ${taken} and ${src} want this name`);
    sources.set(item.name, src);
    let content = await readFile(src, "utf8");
    const dependencies = new Set<string>();
    const registryDependencies = new Set<string>(item.type === "registry:ui" ? [tokensUrl] : []);
    for (const [, spec] of content.matchAll(IMPORT)) {
      if (spec === "@tallwatch/ui/lib/cn") {
        registryDependencies.add("utils");
        content = content.replaceAll(`"${spec}"`, '"@/lib/utils"');
      } else if (spec.startsWith("@tallwatch/ui/") || spec.startsWith(".")) {
        const depSrc = sourceOf(spec, src);
        const dep = itemOf(depSrc);
        queue.push(depSrc);
        registryDependencies.add(`${BASE}/${dep.name}.json`);
        content = content.replaceAll(`"${spec}"`, `"${dep.alias}"`);
      } else {
        const name = packageOf(spec);
        if (name !== "react" && name !== "react-dom") dependencies.add(pinned(name));
      }
    }
    items.set(item.name, {
      $schema: SCHEMA,
      name: item.name,
      type: item.type,
      title: titleOf(item.name),
      description: purpose.get(item.name) ?? `${titleOf(item.name)}, part of the Tallwatch design system.`,
      dependencies: [...dependencies].sort(),
      registryDependencies: [...registryDependencies].sort(),
      files: [{ path: item.out, type: item.type, content }],
    });
  }
  const themes = await themeItems(path.join(PKG, "src/lib/theme.css"), [
    pinned("@fontsource-variable/paper-mono"),
  ]);
  for (const theme of themes) items.set(theme.name, theme);

  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  for (const [name, item] of items) {
    await writeFile(path.join(outDir, `${name}.json`), `${JSON.stringify(item, null, 2)}\n`);
  }
  const index = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "tallwatch",
    homepage: "https://ui.tallwatch.com",
    // shadcn's registry directory wants each item's files listed without their content.
    items: [...items.values()].map(({ name, type, title, description, files }) => ({
      name,
      type,
      title,
      description,
      files: (files as { path: string; type: string }[] | undefined)?.map(({ path: p, type: t }) => ({
        path: p,
        type: t,
      })),
    })),
  };
  await writeFile(path.join(outDir, "registry.json"), `${JSON.stringify(index, null, 2)}\n`);
  return items;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = process.argv[2] ?? path.join(PKG, "design-system/public/r");
  const items = await buildRegistry(out);
  console.log(`registry: ${items.size} items in ${path.relative(process.cwd(), out)}`);
}
