# Tallwatch UI

The design system behind [Tallwatch](https://tallwatch.com): React components, theme tokens, icons and hooks, built on [shadcn/ui](https://ui.shadcn.com) (base-vega) and Tailwind CSS 4. Every component is documented with live examples at [ui.tallwatch.com](https://ui.tallwatch.com).


<img width="3600" height="2085" alt="image" src="https://github.com/user-attachments/assets/55f5070e-a0f6-4ea3-b8ff-c4f61786c063" />

## What is here

- `src/primitives/` – one file per component (button, dialog, data table, timeline, uptime track, …). Each keeps its own helpers, state and styles.
- `src/lib/theme.css` – the colour tokens and base layer. Type sizes, radius, shadows and motion are Tailwind's and shadcn's built-ins.
- `src/icons/` – Solar Line Duotone icons under lucide's names, rendered through `<Icon>`.
- `src/hooks/` – media query, mobile, theme shortcut, copy to clipboard, highlighted code.
- `design-system/` – the Next.js site at ui.tallwatch.com, with examples, props and usage rules for every primitive.
- `lint/` – the rules `pnpm lint:ui` enforces on every use of a primitive.

## Using it

Every primitive is a shadcn registry item at `https://ui.tallwatch.com/r/<name>.json`, so in any project set up with shadcn (Tailwind CSS 4):

```sh
npx shadcn@latest add https://ui.tallwatch.com/r/button.json
```

Or give the registry its short name once, in `components.json`:

```json
"registries": { "@tallwatch": "https://ui.tallwatch.com/r/{name}.json" }
```

```sh
npx shadcn@latest add @tallwatch/button
```

The CLI also pulls what the component needs: the status colours and a few layout tokens, the icon set, hooks and other primitives it imports. Your own colours, corners and fonts stay as they are. For the Tallwatch look, add `theme` too; it replaces them. `https://ui.tallwatch.com/r/registry.json` lists every item.

## Where the work happens

This repository is a read-only mirror of `packages/ui` in the Tallwatch monorepo, pushed on every change to its main branch. Open issues here; pull requests are welcome as proposals and are applied in the monorepo.

## Licence

MIT. Icons are [Solar Icons](https://github.com/480-Design/Solar-Icon-Set) (CC BY 4.0). Fonts: Geist (SIL OFL) and Paper Mono via Fontsource.
