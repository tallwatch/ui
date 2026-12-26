import { TALLWATCH_INK, TALLWATCH_PAPER } from "@tallwatch/ui/brand/mark";
import { TallwatchMark } from "../icons/app-icon";

// Satori reads Tailwind classes from tw when rendering a social card.
declare module "react" {
  interface HTMLAttributes<T> {
    tw?: string;
  }
}

export function BrandSocialCard() {
  return (
    <div
      tw={`flex h-full w-full items-center justify-between px-24 bg-[${TALLWATCH_INK}] text-[${TALLWATCH_PAPER}]`}
    >
      <div tw="flex flex-col">
        <span tw="text-[88px] font-bold tracking-[-4px]">
          Tallwatch
        </span>
        <span tw="mt-4 max-w-[500px] text-[30px] leading-tight">
          Uptime monitoring with multi-region confirmation.
        </span>
      </div>
      <TallwatchMark aria-hidden width={232} height={232} fill={TALLWATCH_PAPER} />
    </div>
  );
}
