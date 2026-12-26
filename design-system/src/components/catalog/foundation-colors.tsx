import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import { parse } from "postcss";
import type { CSSProperties } from "react";
import { DocsSection } from "./docs-prose";
import { COLOR_GROUPS, CONTRAST_ROWS } from "./foundation-colors-rows";

export async function FoundationColors() {
  const css = await readFile(resolve(process.cwd(), "../src/lib/theme.css"), "utf8");
  const values = { ":root": new Map<string, string>(), ".dark": new Map<string, string>() };
  parse(css).walkRules((rule) => {
    if (rule.selector === ":root" || rule.selector === ".dark") {
      const tokens = values[rule.selector];
      rule.walkDecls((declaration) => {
        tokens.set(declaration.prop, declaration.value);
      });
    }
  });

  return (
    <div className="flex flex-col gap-14">
      {COLOR_GROUPS.map((group) => (
        <DocsSection
          key={group.title}
          title={group.title}
          description={group.note}
        >
          <ItemGroup variant="outline">
            {group.rows.map(([name, description, sample]) => {
              const token = `--${name}`;
              const color = `var(${token})`;
              const textOn = typeof sample === "object" ? sample.textOn : undefined;

              return (
                <Item key={token} role="listitem" size="sm">
                  <ItemMedia>
                    <span
                      aria-hidden="true"
                      className={`grid size-7 place-items-center rounded-md border bg-(--swatch-fill) text-xs font-semibold ${
                        sample === "border" ? "border-2 border-(--swatch-color)" : "border-border"
                      } ${textOn ? "text-(--swatch-color)" : ""}`}
                      style={
                        {
                          "--swatch-fill": sample ? `var(--${textOn ?? "card"})` : color,
                          "--swatch-color": color,
                        } as CSSProperties
                      }
                    >
                      {textOn ? "Aa" : null}
                    </span>
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>
                      <code className="font-mono">{token}</code>
                    </ItemTitle>
                    <ItemDescription>{description}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <code className="font-mono text-xs text-muted-foreground">
                      <span className="dark:hidden">{values[":root"].get(token)}</span>
                      <span className="hidden dark:inline">
                        {values[".dark"].get(token) ?? values[":root"].get(token)}
                      </span>
                    </code>
                  </ItemActions>
                </Item>
              );
            })}
          </ItemGroup>
        </DocsSection>
      ))}
      <DocsSection
        title="Contrast checks"
        description="Light and dark contrast measured in sRGB. Pairs below the WCAG AA reference for their role are marked."
      >
        <ItemGroup variant="outline">
          {CONTRAST_ROWS.map(([pair, light, dark, floor]) => (
            <Item key={pair} role="listitem" size="sm">
              <ItemContent>
                <ItemTitle>{pair}</ItemTitle>
                <ItemDescription>AA reference {floor}:1</ItemDescription>
              </ItemContent>
              <ItemActions>
                <span className="text-sm text-muted-foreground tabular-nums">
                  Light {light.toFixed(2)}:1{light < floor ? " (below AA)" : ""}
                  {", "}
                  Dark {dark.toFixed(2)}:1{dark < floor ? " (below AA)" : ""}
                </span>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </DocsSection>
    </div>
  );
}
