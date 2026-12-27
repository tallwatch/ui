import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { TALLWATCH_INK, TALLWATCH_PAPER } from "@tallwatch/ui/brand/mark";
import { TallwatchMark } from "@tallwatch/ui/icons/app-icon";
import { ImageResponse } from "next/og";
import { groupOf, type Page } from "../catalog/registry";
import { ogCaption } from "./og-caption";
import { SITE_NAME } from "./page-metadata";

export const OG_SIZE = { width: 1200, height: 630 };

const read = (file: string) => readFileSync(path.join(process.cwd(), file));

// Satori spaces words as if unkerned but draws them kerned, which leaves gaps; renaming the "kern" feature turns it off.
function geist(weight: string) {
  const data = read(`node_modules/geist/dist/fonts/geist-sans/Geist-${weight}.ttf`);
  const kern = data.indexOf("kern");
  if (kern >= 0) data.write("xern", kern);
  return data;
}

/** A page's share image, in the layout of tallwatch.com's. Satori has no stylesheet, so theme tokens cannot reach it. */
export function ogCard(page: Page) {
  const file = `og/${page.slug}.png`;
  const picture = existsSync(path.join(process.cwd(), file)) && `data:image/png;base64,${read(file).toString("base64")}`;
  return new ImageResponse(
    <div
      tw={`flex h-full w-full bg-[${TALLWATCH_INK}] text-[${TALLWATCH_PAPER}]`}
      // oxlint-disable-next-line shadcn/no-inline-styles -- Satori's classes have no radial gradient.
      style={{ backgroundImage: "radial-gradient(circle at 85% 0%, rgba(238, 238, 240, 0.09), transparent 60%)" }}
    >
      <div tw="absolute left-[72px] top-[64px] flex items-center text-[32px] font-semibold tracking-[-0.02em]">
        <TallwatchMark aria-hidden width={40} height={40} fill={TALLWATCH_PAPER} />
        <span tw="ml-4">{SITE_NAME}</span>
      </div>
      {picture ? (
        <div tw="absolute left-[648px] top-[112px] flex h-[518px] w-[552px] overflow-hidden rounded-tl-[18px] border-l border-t border-zinc-700 shadow-2xl">
          <img alt="" src={picture} width={552} height={518} />
        </div>
      ) : null}
      <div tw={`absolute bottom-[72px] left-[72px] flex flex-col ${picture ? "w-[520px]" : "w-[1056px]"}`}>
        <div tw="text-[30px] font-medium text-blue-500">{groupOf(page)}</div>
        <div tw="mt-4 text-[72px] font-medium leading-[1.05] tracking-[-0.045em]">
          {/* A hook's name is one long word: let it break before a capital. */}
          {page.name.replace(/(?<=[a-z])(?=[A-Z])/g, "\u200b")}
        </div>
        <div tw="mt-6 text-[30px] leading-[1.35] text-zinc-300">{ogCaption(page)}</div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Geist", data: geist("Regular"), weight: 400 },
        { name: "Geist", data: geist("Medium"), weight: 500 },
        { name: "Geist", data: geist("SemiBold"), weight: 600 },
      ],
    },
  );
}
