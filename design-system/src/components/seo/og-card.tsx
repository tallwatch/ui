import { TALLWATCH_INK, TALLWATCH_PAPER } from "@tallwatch/ui/brand/mark";
import { TallwatchMark } from "@tallwatch/ui/icons/app-icon";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "./page-metadata";

export const OG_SIZE = { width: 1200, height: 630 };

// Social card: monochrome like the brand. Satori renders it with no stylesheet, so theme tokens cannot reach it; `tw` takes Tailwind's palette.
export function ogCard({ title, description }: { title: string; description: string }) {
  return new ImageResponse(
    <div tw={`flex h-full w-full flex-col justify-between p-20 bg-[${TALLWATCH_INK}] text-[${TALLWATCH_PAPER}]`}>
      <div tw="flex items-center text-4xl">
        <TallwatchMark aria-hidden width={56} height={56} fill={TALLWATCH_PAPER} />
        <span tw="ml-5">{SITE_NAME}</span>
      </div>
      <div tw="flex flex-col">
        <div tw="text-[88px] leading-[1.05] tracking-[-2px]">{title}</div>
        <div tw="mt-6 max-w-[980px] text-[32px] leading-[1.4] text-zinc-400">{description}</div>
      </div>
    </div>,
    OG_SIZE,
  );
}
