"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** CLI / Manual switcher. Both panels are rendered on the server and passed in. */
export function InstallTabs({ cli, manual }: { cli: React.ReactNode; manual: React.ReactNode }) {
  const [tab, setTab] = React.useState<"cli" | "manual">("cli")
  return (
    <div className="grid gap-4">
      <div role="tablist" aria-label="Installation" className="flex gap-1 border-b border-border">
        {([["cli", "CLI"], ["manual", "Manual"]] as const).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "relative -mb-px px-3 pb-2 pt-1 font-display text-lg uppercase tracking-[0.06em] outline-none focus-visible:ring-2 focus-visible:ring-ring",
              tab === id ? "text-primary after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" hidden={tab !== "cli"}>{cli}</div>
      <div role="tabpanel" hidden={tab !== "manual"}>{manual}</div>
    </div>
  )
}
