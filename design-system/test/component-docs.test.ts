import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import type { ApiPart } from "../src/components/catalog/component-doc.ts";
import { consumerImports } from "../src/components/catalog/install.ts";
import { COMPONENTS, FOUNDATION_PAGES, PAGES } from "../src/components/catalog/registry.ts";
import { HOOK_PAGES } from "../src/components/catalog/registry-hooks.ts";

const ROOT = join(import.meta.dirname, "../../../..");
const CATALOG_DIR = join(import.meta.dirname, "../src/components/catalog");
const CONTENT_DIR = join(import.meta.dirname, "../content");
const UI = join(ROOT, "packages/ui/src");
// The order of every page, as on shadcn's site. The examples sit between these two lists.
const FIRST = ["Installation", "Usage", "Composition"];
const LAST = ["Best practices", "Accessibility", "API reference"];
const isHook = (slug: string) => slug.startsWith("use-");
// What fits beside the copy button without scrolling sideways.
const MAX_LINE = 78;

/** Exported components: PascalCase names, so no hooks, variants or CONSTANTS. */
function exportedParts(file: string): string[] {
  const source = readFileSync(file, "utf8");
  const listed = [...source.matchAll(/^export \{([^}]*)\}/gm)].flatMap((m) => m[1].split(","));
  const inline = [...source.matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]);
  return [...listed, ...inline].map((name) => name.trim()).filter((name) => /^[A-Z][A-Za-z]*[a-z]\w*$/.test(name));
}

const allParts = new Set(
  readdirSync(join(UI, "primitives")).flatMap((file) => exportedParts(join(UI, "primitives", file))),
);

/** The text under each "## " heading. */
const sectionsOf = (mdx: string) =>
  new Map(mdx.split(/^## /m).slice(1).map((part) => [part.split("\n", 1)[0], part.slice(part.indexOf("\n"))]));

const practiceCount = (text = "") => text.match(/^- /gm)?.length ?? 0;

const docs = await Promise.all(
  [...COMPONENTS, ...HOOK_PAGES].map(async (entry) => {
    const content = join(CONTENT_DIR, `${entry.slug}.mdx`);
    const mdx = existsSync(content) ? readFileSync(content, "utf8") : "";
    const api = join(CATALOG_DIR, "api", `${entry.slug}.ts`);
    const dir = join(CATALOG_DIR, "examples", entry.slug);
    return {
      entry,
      mdx,
      sections: sectionsOf(mdx),
      api: (existsSync(api) ? (await import(api)).default : null) as Record<string, ApiPart> | null,
      files: existsSync(dir) ? readdirSync(dir).map((file) => ({ file, source: readFileSync(join(dir, file), "utf8") })) : [],
    };
  }),
);

function check(problemsOf: (page: (typeof docs)[number]) => string[]) {
  assert.deepEqual(docs.flatMap((page) => problemsOf(page).map((problem) => `${page.entry.slug}: ${problem}`)), []);
}

test("every component page follows the pattern, with an api file and its examples", () => {
  check(({ entry, mdx, sections, api, files }) => {
    if (!mdx) return [`create content/${entry.slug}.mdx`];
    const shown = [...mdx.matchAll(/<Example file="([\w-]+)"/g)].map(([, file]) => `${file}.tsx`);
    const titles = [...sections.keys()];
    const first = FIRST.filter((title) => title !== "Composition" || sections.has(title));
    // A hook draws nothing, so its page has no preview and maybe no accessibility notes. Its few parameters are written by hand.
    const last = LAST.filter((title) => title !== "Accessibility" || !isHook(entry.slug) || sections.has(title));
    return [
      ...(api || isHook(entry.slug) ? [] : [`create api/${entry.slug}.ts`]),
      ...(isHook(entry.slug) || /^<(Example |Playground )/.test(mdx) ? [] : ["start with a <Playground /> or an <Example />"]),
      ...(mdx.startsWith("<Playground />") === existsSync(join(CATALOG_DIR, "playgrounds", `${entry.slug}.tsx`))
        ? []
        : ["<Playground /> and the file in playgrounds/ go together"]),
      ...(titles.slice(0, first.length).join() === first.join() ? [] : [`start with ${first.join(", ")}`]),
      ...(titles.slice(-last.length).join() === last.join() ? [] : [`end with ${last.join(", ")}`]),
      ...titles
        .slice(first.length, -last.length)
        .filter((title) => !sections.get(title)?.includes("<Example "))
        .map((title) => `${title} shows no example`),
      ...(isHook(entry.slug) || sections.get("API reference")?.includes("<Props />") ? [] : ["put <Props /> under API reference"]),
      ...shown.filter((file) => !files.some((f) => f.file === file)).map((file) => `${file} is shown but missing`),
      ...files.filter((f) => !shown.includes(f.file)).map((f) => `${f.file} is not on the page`),
    ];
  });
});

test("every page has three to seven best practices, and names another component to use", () => {
  const slugs = new Set([...COMPONENTS, ...HOOK_PAGES].map((entry) => entry.slug));
  check(({ entry, sections }) => {
    const text = sections.get("Best practices") ?? "";
    const count = practiceCount(text);
    const others = [...text.matchAll(/\]\(\/([\w-]+)\)/g)].map(([, slug]) => slug);
    return [
      ...(count >= 3 && count <= 7 ? [] : [`${count} best practices`]),
      ...(others.some((slug) => slug !== entry.slug && slugs.has(slug)) ? [] : ["name a component to use instead"]),
    ];
  });
});

test("pages stay short", () => {
  check(({ sections }) =>
    [...sections].flatMap(([title, text]) => {
      const prose = text.replace(/```[\s\S]*?```/g, "").split("\n").filter((line) => line && !/^(<|\|)/.test(line));
      const words = prose.join(" ").split(/\s+/).length;
      const limit = title === "Best practices" ? 130 : title === "Accessibility" ? 90 : 40;
      return words > limit ? [`${title} has ${words} words, over ${limit}`] : [];
    }),
  );
});

test("the import under Usage names real parts", () => {
  check(({ sections }) =>
    [...(sections.get("Usage") ?? "TODO").matchAll(/TODO|import \{([^}]*)\} from "@\/(?:components\/ui|hooks)\/([\w-]+)"/g)].flatMap(
      ([, names, file]) => {
        if (!names) return ["write Usage"];
        const path = [join(UI, "primitives", `${file}.tsx`), join(UI, "icons", `${file}.tsx`), join(UI, "hooks", `${file}.ts`)].find(existsSync);
        if (!path) return file === "icons" ? [] : [`no component ${file}`];
        const source = readFileSync(path, "utf8");
        return names.split(",").map((name) => name.trim()).filter((name) => name && !new RegExp(`\\b${name}\\b`).test(source));
      },
    ),
  );
});

test("every foundation page has three to five best practices", () => {
  const counts = FOUNDATION_PAGES.map(({ slug }) => {
    const mdx = readFileSync(join(CONTENT_DIR, `${slug}.mdx`), "utf8");
    return [slug, practiceCount(sectionsOf(mdx).get("Best practices"))] as const;
  });
  assert.deepEqual(counts.filter(([, count]) => count < 3 || count > 5), []);
});

test("every page has its content, and every link between pages leads to one", () => {
  const files = readdirSync(CONTENT_DIR);
  const pages = new Set(PAGES.map(({ slug }) => `/${slug}`));
  assert.deepEqual(files.sort(), PAGES.map(({ slug }) => `${slug}.mdx`).sort());
  const broken = files.flatMap((file) =>
    [...readFileSync(join(CONTENT_DIR, file), "utf8").matchAll(/\]\((\/[^)#]*)/g)]
      .filter(([, href]) => href !== "/" && !pages.has(href))
      .map(([, href]) => `${file}: ${href}`),
  );
  assert.deepEqual(broken, []);
});

test("a page promises other props only when the component passes them on", () => {
  check(({ entry, sections }) => {
    const passes = entry.sources.some((source) => /\{\.\.\.(props|rest)\}/.test(readFileSync(join(ROOT, source), "utf8")));
    const text = sections.get("API reference") ?? "";
    // A library underneath takes its own props through data or options, so naming it is always fine.
    const claims = text.includes("pass through to the element it renders");
    return claims && !passes ? ["it drops props that are not listed"] : [];
  });
});

test("the API lists every part a primitive exports", () => {
  check(({ entry, api }) =>
    entry.sources
      .filter((source) => source.startsWith("packages/ui/src/primitives/"))
      .flatMap((source) => exportedParts(join(ROOT, source)))
      .filter((part) => api && !(part in api))
      .map((part) => `say what ${part} does`),
  );
});

test("the composition names real parts", () => {
  check(({ sections }) =>
    [...(sections.get("Composition") ?? "").matchAll(/\b[A-Z]\w+$/gm)].filter(([part]) => !allParts.has(part)).map(([part]) => `no ${part}`),
  );
});

test("docs are written in whole sentences", () => {
  check(({ sections, api }) => {
    const props = Object.values(api ?? {}).flatMap((part) => [
      part.does,
      ...Object.values(part.props ?? {}).flatMap((prop) => [prop.does ?? ".", ...Object.values(prop.values ?? {})]),
    ]);
    const page = [...sections.entries()]
      .flatMap(([, text]) => text.replace(/```[\s\S]*?```/g, "").split("\n"))
      .filter((line) => line && !/^(#|<|\| (Key|Name|---) )/.test(line))
      .map((line) => line.replace(/ \|$/, ""));
    return [...props, ...page].filter((text) => !/[.?]$/.test(text)).map((text) => `end with a period: ${text}`);
  });
});

test("every example can be copied into a project as it is", () => {
  check(({ files }) =>
    files.flatMap(({ file, source }) => {
      const code = consumerImports(source);
      const targets = [...code.matchAll(/"@\/components\/ui\/([\w-]+)"/g)].map((m) => m[1]);
      return [
        ...(source.startsWith('"use client";\n') ? [] : ['start with "use client"']),
        ...(/from "(?:\.|@\/)/.test(source) ? ["import only from packages, and keep the data in the file"] : []),
        ...(code.includes("@tallwatch/") ? ["an import only the monorepo has"] : []),
        ...targets
          .filter((name) => name !== "icons" && !existsSync(join(UI, "primitives", `${name}.tsx`)) && !existsSync(join(UI, "icons", `${name}.tsx`)))
          .map((name) => `no component ${name}`),
        ...code.split("\n").flatMap((line, i) => (line.length > MAX_LINE ? [`line ${i + 1} is over ${MAX_LINE} characters`] : [])),
      ].map((problem) => `${file}: ${problem}`);
    }),
  );
});
