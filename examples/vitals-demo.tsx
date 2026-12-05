"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Vitals } from "@/components/ui/vitals"

export default function VitalsDemo() {
  const [hp, setHp] = React.useState(72)
  const [ar, setAr] = React.useState(40)
  return (
    <div className="grid justify-items-center gap-5">
      <div className="flex items-center gap-8">
        <Vitals health={hp} armor={ar} />
        <Vitals health={18} armor={0} size={96} />
      </div>
      <div className="flex gap-2">
        <Button variant="destructive" onClick={() => (ar > 0 ? setAr((a) => Math.max(0, a - 20)) : setHp((h) => Math.max(0, h - 15)))}>Take hit</Button>
        <Button variant="outline" onClick={() => { setHp(100); setAr(100) }}>Heal</Button>
      </div>
    </div>
  )
}
