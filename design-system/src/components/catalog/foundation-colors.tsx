import { Badge } from "@tallwatch/ui/primitives/badge";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@tallwatch/ui/primitives/item";
import type { CSSProperties } from "react";
import { COLOR_GROUPS } from "./foundation-colors-rows";
import { CONTRAST_PAIRS } from "./foundation-contrast";
import { lowestContrast, readTheme } from "./theme-tokens";

export async function Swatches({ group }: { group: string }) {
  const theme = await readTheme();
  return (
    <div className="not-typeset mt-4">
      <ItemGroup variant="outline">
        {COLOR_GROUPS[group].map(([name, description, sample]) => {
          const token = `--${name}`;
          const color = `var(${token})`;
          const textOn = typeof sample === "object" ? sample.textOn : undefined;

          return (
            <Item key={token} size="sm">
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
                  <span className="dark:hidden">{theme.light.get(token)}</span>
                  <span className="hidden dark:inline">{theme.dark.get(token)}</span>
                </code>
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>
    </div>
  );
}

export async function Contrast() {
  const theme = await readTheme();
  return (
    <div className="not-typeset mt-4">
      <ItemGroup variant="outline">
        {CONTRAST_PAIRS.map((row) => {
          const light = lowestContrast(row, "light", theme.light);
          const dark = lowestContrast(row, "dark", theme.dark);
          return (
            <Item key={row.pair} size="sm">
              <ItemContent>
                <ItemTitle meta={row.where}>{row.pair}</ItemTitle>
                {row.gap ? <ItemDescription>{row.gap}</ItemDescription> : null}
              </ItemContent>
              <ItemActions>
                <Ratio theme="Light" value={light} floor={row.floor} />
                <Ratio theme="Dark" value={dark} floor={row.floor} />
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>
    </div>
  );
}

// Rounded down, so 4.496 never reads as a pass.
function Ratio({ theme, value, floor }: { theme: string; value: number; floor: number }) {
  return (
    <Badge variant={value < floor ? "warning" : "outline"}>
      {theme} {(Math.floor(value * 100) / 100).toFixed(2)}
    </Badge>
  );
}
