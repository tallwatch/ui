import { CodeView } from "@tallwatch/ui/primitives/code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@tallwatch/ui/primitives/tabs";
import path from "node:path";
import { AddCommand } from "./add-command";
import { readContentFile } from "./content";
import { addCommands } from "./install";
import { CATALOG } from "./registry";

type Item = { dependencies: string[]; registryDependencies?: string[]; files: { path: string; content: string }[] };

const readItem = (name: string): Item => JSON.parse(readContentFile(`public/r/${name}.json`));
const ownNames = (urls: string[] = []) => urls.flatMap((url) => /\/([\w-]+)\.json$/.exec(url)?.[1] ?? []);

/** The component, and any other part its page documents that the first command would not bring along. */
export function installNames(slug: string) {
  const seen = new Set<string>();
  const visit = (name: string) => {
    if (seen.has(name)) return;
    seen.add(name);
    ownNames(readItem(name).registryDependencies).forEach(visit);
  };
  visit(slug);
  const documented = CATALOG.find((entry) => entry.slug === slug)?.sources ?? [];
  return [slug, ...documented.map((source) => path.parse(source).name).filter((name) => !seen.has(name))];
}

/** The two ways to add a component: the CLI, or its source by hand. */
export function Installation({ slug }: { slug: string }) {
  const item = readItem(slug);
  const [file] = item.files;
  const needs = ownNames(item.registryDependencies);
  return (
    <div className="not-typeset mt-4">
      <Tabs defaultValue="command">
        <TabsList aria-label="Installation">
          <TabsTrigger value="command">Command</TabsTrigger>
          <TabsTrigger value="manual">Manual</TabsTrigger>
        </TabsList>
        <TabsContent value="command">
          <AddCommand commands={addCommands(...installNames(slug))} />
        </TabsContent>
        <TabsContent value="manual">
          <ol className="flex list-decimal flex-col gap-4 ps-5 marker:text-muted-foreground">
            {item.dependencies.length ? (
              <li>
                Install the dependencies.
                <div className="mt-2">
                  <CodeView code={`npm install ${item.dependencies.join(" ")}`} language="bash" />
                </div>
              </li>
            ) : null}
            <li>
              Copy the source into <code className="font-mono text-xs">{file.path}</code>.
              <div className="mt-2">
                <CodeView code={file.content.trimEnd()} title={file.path} language="tsx" />
              </div>
            </li>
            {needs.length ? (
              <li>
                Add what it imports the same way: {needs.join(", ")}. The files are in{" "}
                <a className="underline underline-offset-4" href="https://github.com/tallwatch/ui/tree/master/src">
                  tallwatch/ui
                </a>
                .
              </li>
            ) : null}
          </ol>
        </TabsContent>
      </Tabs>
    </div>
  );
}
