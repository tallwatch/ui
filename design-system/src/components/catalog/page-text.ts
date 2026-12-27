import { loadApi } from "./component-doc";
import { readContent } from "./content";
import { readExample } from "./example";
import { addCommands, consumerImports } from "./install";
import { installNames } from "./installation";
import { findPage } from "./registry";

/** A page as plain Markdown, without its title; without the code, its part of llms.txt. */
export async function pageAsText(slug: string, { withCode }: { withCode: boolean }) {
  const page = readContent(slug);
  const props = page.includes("<Props />") ? await propsAsText(slug) : "";
  return page
    .replace("<Playground />\n\n", "")
    .replace(/^<Example file="([\w-]+)".*\/>\n\n?/gm, (_, file) =>
      withCode ? `\`\`\`tsx\n${consumerImports(readExample(slug, file))}\n\`\`\`\n\n` : "",
    )
    .replace("<Installation />", () => `\`\`\`bash\n${addCommands(...installNames(slug)).npm}\n\`\`\``)
    .replace(/<\/?Kbd>/g, "")
    .replace("<Props />", () => props);
}

/** The page with its title and lead: what Copy page puts on the clipboard, and /<slug>/index.md. */
export async function wholePageAsText(slug: string) {
  const page = findPage(slug);
  return page ? `# ${page.name}\n\n${page.lead ?? page.purpose}\n\n${await pageAsText(slug, { withCode: true })}` : "";
}

async function propsAsText(slug: string) {
  const lines: string[] = [];
  for (const [part, { does, props = {} }] of Object.entries(await loadApi(slug))) {
    lines.push(`### ${part}`, "", does, "");
    for (const [name, prop] of Object.entries(props)) {
      const type = prop.type ?? Object.keys(prop.values ?? {}).map((value) => `"${value}"`).join(" | ");
      const facts = [type, prop.required && "required", prop.default && `default ${prop.default}`];
      lines.push(`- ${name} (${facts.filter(Boolean).join(", ")})${prop.does ? `: ${prop.does}` : ""}`);
      for (const [value, meaning] of Object.entries(prop.values ?? {})) lines.push(`  - "${value}": ${meaning}`);
    }
    if (Object.keys(props).length) lines.push("");
  }
  return lines.join("\n").trimEnd();
}
