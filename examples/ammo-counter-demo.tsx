"use client"

import * as React from "react"

import { AmmoCounter } from "@/components/ui/ammo-counter"
import { Button } from "@/components/ui/button"

export default function AmmoCounterDemo() {
  const [clip, setClip] = React.useState(12)
  const [reserve, setReserve] = React.useState(48)
  const [reloading, setReloading] = React.useState(false)
  const reload = () => {
    if (reloading || reserve === 0) return
    setReloading(true)
    setTimeout(() => {
      const take = Math.min(30 - clip, reserve)
      setClip((c) => c + take)
      setReserve((r) => r - take)
      setReloading(false)
    }, 900)
  }
  return (
    <div className="grid justify-items-center gap-4">
      <AmmoCounter weapon="Flare gun" clip={clip} clipSize={30} reserve={reserve} reloading={reloading} />
      <div className="flex gap-2">
        <Button variant="outline" disabled={clip === 0 || reloading} onClick={() => setClip((c) => c - 1)}>Fire</Button>
        <Button variant="neon" disabled={reloading || clip === 30} onClick={reload}>Reload</Button>
      </div>
    </div>
  )
}
