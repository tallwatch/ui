export const REGISTRY_LINE = '"registries": { "@tallwatch": "https://ui.tallwatch.com/r/{name}.json" }';

export function installCommand(name: string) {
  return `npx shadcn@latest add @tallwatch/${name}`;
}
