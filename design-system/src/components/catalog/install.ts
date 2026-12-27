const REGISTRY = "https://ui.tallwatch.com/r";

/** The add command for each package manager. The full address works in any shadcn project with no setup. */
export const addCommands = (...names: string[]) => {
  const add = `shadcn@latest add ${names.map((name) => `${REGISTRY}/${name}.json`).join(" ")}`;
  return { npm: `npx ${add}`, pnpm: `pnpm dlx ${add}`, yarn: `yarn dlx ${add}`, bun: `bunx --bun ${add}` };
};

/** Import paths as they are in a project the shadcn CLI installed into, the same mapping registry/build.mts uses. */
export function consumerImports(code: string) {
  return code
    .replaceAll('"@tallwatch/ui/lib/cn"', '"@/lib/utils"')
    .replaceAll('"@tallwatch/ui/icons"', '"@/components/ui/icons"')
    .replace(/"@tallwatch\/ui\/(?:primitives|icons)\//g, '"@/components/ui/')
    .replace(/"@tallwatch\/ui\/(hooks|lib)\//g, '"@/$1/');
}
