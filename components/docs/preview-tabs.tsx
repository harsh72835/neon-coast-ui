"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** Preview / Code switcher used on every component page. */
export function PreviewTabs({ preview, code, className }: { preview: React.ReactNode; code: React.ReactNode; className?: string }) {
  const [tab, setTab] = React.useState<"preview" | "code">("preview")
  return (
    <div className={cn("grid gap-3", className)}>
      <div role="tablist" aria-label="Example" className="flex gap-1 border-b border-border">
        {(["preview", "code"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              "relative -mb-px px-3 pb-2 pt-1 font-display text-lg uppercase tracking-[0.06em] outline-none focus-visible:ring-2 focus-visible:ring-ring",
              tab === t ? "text-primary after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <div role="tabpanel" hidden={tab !== "preview"}>
        <div className="flex min-h-[320px] w-full items-center justify-center overflow-x-auto rounded-lg border border-border bg-background p-6 sm:p-10 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px]">
          {preview}
        </div>
      </div>
      <div role="tabpanel" hidden={tab !== "code"}>
        {code}
      </div>
    </div>
  )
}
