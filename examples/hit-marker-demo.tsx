"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { DamageVignette, HitMarker } from "@/components/ui/hit-marker"

export default function HitMarkerDemo() {
  const [hit, setHit] = React.useState<{ n: number; kind: "hit" | "kill" }>({ n: 0, kind: "hit" })
  const [hurt, setHurt] = React.useState(0)
  return (
    <div className="grid w-full max-w-lg gap-4">
      <div className="relative grid h-56 place-items-center overflow-hidden rounded-lg border-2 border-input bg-dusk">
        <HitMarker hitKey={hit.n || undefined} kind={hit.kind} size={48} />
        <DamageVignette hitKey={hurt || undefined} intensity={0} />
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" onClick={() => setHit((h) => ({ n: h.n + 1, kind: "hit" }))}>Hit</Button>
        <Button variant="outline" onClick={() => setHit((h) => ({ n: h.n + 1, kind: "kill" }))}>Final hit</Button>
        <Button variant="destructive" onClick={() => setHurt((n) => n + 1)}>Take damage</Button>
      </div>
    </div>
  )
}
