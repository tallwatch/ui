# Tallwatch UI

The design system behind [Tallwatch](https://tallwatch.com): React components, theme tokens, icons and hooks, built on [shadcn/ui](https://ui.shadcn.com) (base-vega) and Tailwind CSS 4. Every component is documented with live examples at [ui.tallwatch.com](https://ui.tallwatch.com).

## What is here

- `src/primitives/` – one file per component (button, dialog, data table, timeline, uptime track, …). Each keeps its own helpers, state and styles.
- `src/lib/theme.css` – the colour tokens and base layer. Type sizes, radius, shadows and motion are Tailwind's and shadcn's built-ins.
- `src/icons/` – Solar Line Duotone icons under lucide's names, rendered through `<Icon>`.
- `src/hooks/` – media query, mobile, theme shortcut, copy to clipboard, highlighted code.
- `design-system/` – the Next.js site at ui.tallwatch.com, with a specimen and usage rules for every primitive.
- `lint/` – the rules `pnpm lint:ui` enforces on every use of a primitive.

## Using it

A shadcn registry, so that `npx shadcn add` can pull single components with their tokens, is being set up. Until then, copy the files you need from `src/`; each primitive imports only from this package, React and the dependencies listed in `package.json`.

## Where the work happens

This repository is a read-only mirror of `packages/ui` in the Tallwatch monorepo, pushed on every change to its main branch. Open issues here; pull requests are welcome as proposals and are applied in the monorepo.

## Licence

MIT. Icons are [Solar Icons](https://github.com/480-Design/Solar-Icon-Set) (CC BY 4.0). Fonts: Geist (SIL OFL) and Paper Mono via Fontsource.
