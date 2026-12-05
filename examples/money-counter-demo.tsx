"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { MoneyCounter } from "@/components/ui/money-counter"

export default function MoneyCounterDemo() {
  const [cash, setCash] = React.useState(1_204_880)
  return (
    <div className="flex flex-wrap items-center gap-6">
      <MoneyCounter value={cash} size="lg" />
      <div className="flex gap-2">
        <Button size="sm" onClick={() => setCash((c) => c + 12_500)}>Get paid</Button>
        <Button size="sm" variant="outline" onClick={() => setCash((c) => c - 800)}>Buy fuel</Button>
      </div>
    </div>
  )
}
