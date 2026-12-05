import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Cinematic black bars that slide in over a scene, with optional caption and "skip" hint.
 * Wrap your content; bars ignore the pointer. New component — not part of stock shadcn/ui.
 */
function CutsceneLetterbox({
  active = true,
  barSize = "12%",
  caption,
  skipHint,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  active?: boolean
  /** Bar height, any CSS length. */
  barSize?: string
  /** Shown in the bottom bar, e.g. a chapter title or subtitles. */
  caption?: React.ReactNode
  /** e.g. "Hold Esc to skip" — shown in the top bar. */
  skipHint?: React.ReactNode
}) {
  const bar = "pointer-events-none absolute inset-x-0 z-20 flex items-center bg-black px-[4%] transition-transform duration-500 ease-out motion-reduce:transition-none"
  return (
    <div data-slot="cutscene-letterbox" data-active={active || undefined} className={cn("relative overflow-hidden", className)} {...props}>
      {children}
      <div aria-hidden={!skipHint} className={cn(bar, "top-0 justify-end", active ? "translate-y-0" : "-translate-y-full")} style={{ height: barSize }}>
        {skipHint && <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/60">{skipHint}</span>}
      </div>
      <div className={cn(bar, "bottom-0 justify-center", active ? "translate-y-0" : "translate-y-full")} style={{ height: barSize }}>
        {caption && <span className="font-display text-lg uppercase tracking-[0.14em] text-white/90 sm:text-xl">{caption}</span>}
      </div>
    </div>
  )
}

export { CutsceneLetterbox }
