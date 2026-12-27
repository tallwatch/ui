import type { CatalogEntry } from "./registry.ts";

const hook = (slug: string, name: string, purpose: string): CatalogEntry => ({
  slug,
  name,
  purpose,
  sources: [`packages/ui/src/hooks/${slug}.ts`],
});

export const HOOK_PAGES: readonly CatalogEntry[] = [
  hook("use-copy-to-clipboard", "useCopyToClipboard", "Copies text and says for two seconds whether it worked."),
  hook("use-highlighted-code", "useHighlightedCode", "Highlights code in the browser and loads only the language it needs."),
  hook("use-mobile", "useIsMobile", "Tells whether the window is narrower than 768px."),
  hook("use-media-query", "useMediaQuery", "Tells whether a CSS media query matches, and updates when that changes."),
  hook("use-theme-shortcut", "useThemeShortcut", "Switches between the light and the dark theme with the D key."),
];
