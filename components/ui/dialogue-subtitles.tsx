"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Cutscene / call subtitles: speaker name in their colour, the line typed out letter by letter
 * (instant for reduced motion), and an optional "continue" hint.
 * New component — not part of stock shadcn/ui.
 */
function DialogueSubtitles({
  speaker,
  line,
  speakerColor = "var(--primary)",
  typewriter = true,
  speed = 28,
  onDone,
  continueHint,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  speaker?: React.ReactNode
  line: string
  speakerColor?: string
  typewriter?: boolean
  /** ms per character. */
  speed?: number
  onDone?: () => void
  /** e.g. "Space" — shows "Space to continue" after the line finishes. */
  continueHint?: React.ReactNode
}) {
  const [n, setN] = React.useState(typewriter ? 0 : line.length)
  const doneRef = React.useRef(onDone)
  doneRef.current = onDone

  React.useEffect(() => {
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (!typewriter || reduce) {
      setN(line.length)
      doneRef.current?.()
      return
    }
    setN(0)
    let i = 0
    const id = setInterval(() => {
      i++
      setN(i)
      if (i >= line.length) {
        clearInterval(id)
        doneRef.current?.()
      }
    }, speed)
    return () => clearInterval(id)
  }, [line, typewriter, speed])

  const finished = n >= line.length
  return (
    <div data-slot="dialogue-subtitles" className={cn("mx-auto grid w-full max-w-3xl justify-items-center gap-2 text-center", className)} {...props}>
      <p className="rounded-lg bg-background/75 px-4 py-2.5 text-lg leading-relaxed text-foreground shadow-[0_0_0_1px_var(--border)] backdrop-blur-sm [text-wrap:balance] sm:text-xl">
        {speaker && (
          <span className="mr-2 font-display text-xl uppercase tracking-[0.06em] sm:text-2xl" style={{ color: speakerColor, textShadow: `0 0 12px ${speakerColor}` }}>
            {speaker}:
          </span>
        )}
        <span aria-hidden>{line.slice(0, n)}</span>
        <span aria-hidden className="invisible">{line.slice(n)}</span>
        <span className="sr-only">{line}</span>
      </p>
      {continueHint && (
        <p className={cn("flex items-center gap-1.5 text-xs text-muted-foreground transition-opacity", finished ? "opacity-100" : "opacity-0")} aria-hidden={!finished}>
          <kbd className="rounded border border-b-2 border-input bg-card px-1.5 font-mono text-[11px] text-foreground">{continueHint}</kbd>
          to continue
        </p>
      )}
    </div>
  )
}

export { DialogueSubtitles }
