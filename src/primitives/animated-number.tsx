"use client"

import NumberFlow, { type Format } from "@number-flow/react"

const ROLL = { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
const FADE = { duration: 120, easing: "ease-out" }

function AnimatedNumber({
  value,
  format,
  prefix,
  suffix,
}: {
  value: number
  format?: Format
  prefix?: string
  suffix?: string
}) {
  return (
    <NumberFlow
      value={value}
      format={format}
      prefix={prefix}
      suffix={suffix}
      locales="en-US"
      transformTiming={ROLL}
      spinTiming={ROLL}
      opacityTiming={FADE}
      className="tabular-nums"
    />
  )
}

export { AnimatedNumber, type Format as AnimatedNumberFormat }
