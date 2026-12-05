"use client"

import * as React from "react"

import { Countdown } from "@/components/ui/countdown"

export default function CountdownDemo() {
  // Three days from when the page opens, so the demo always ticks.
  const [to] = React.useState(() => Date.now() + 3 * 86400000 + 7 * 3600000 + 42 * 60000)
  return (
    <div className="grid justify-items-center gap-4 text-center">
      <p className="font-display text-2xl uppercase tracking-[0.08em] text-secondary">Launch in</p>
      <Countdown to={to} />
    </div>
  )
}
