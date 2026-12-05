"use client"

import * as React from "react"

import { LoadingScreen } from "@/components/ui/loading-screen"

const tips = [
  "Hold Shift while driving to drift around corners.",
  "Radio stations change with the district you’re in.",
  "Sunsets are best from the Seawall Road pier.",
]

export default function LoadingScreenDemo() {
  const [p, setP] = React.useState(12)
  React.useEffect(() => {
    const id = setInterval(() => setP((v) => (v >= 100 ? 0 : v + 4)), 300)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="relative aspect-video w-full max-w-3xl overflow-hidden rounded-lg border-2 border-input">
      <LoadingScreen title="Tidewater Beach" subtitle="Chapter 2 · Marina Lights" progress={p} tips={tips} tipInterval={4000} />
    </div>
  )
}
