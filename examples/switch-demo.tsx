import type * as React from "react"

import { Switch } from "@/components/ui/switch"

function Row({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6 border-b border-border py-3 last:border-0">
      <label htmlFor={id}>
        <span className="block font-display text-lg uppercase tracking-[0.06em]">{label}</span>
        {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
      </label>
      {children}
    </div>
  )
}

export default function SwitchDemo() {
  return (
    <div className="w-full max-w-md">
      <Row id="subtitles" label="Subtitles"><Switch id="subtitles" defaultChecked /></Row>
      <Row id="aim" label="Aim assist" hint="Locks on to the nearest target"><Switch id="aim" /></Row>
      <Row id="crossplay" label="Crossplay"><Switch id="crossplay" disabled /></Row>
    </div>
  )
}
