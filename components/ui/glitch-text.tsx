import * as React from "react"

import { cn } from "@/lib/utils"

const KEYFRAMES = `@keyframes nc-glitch-a{0%,86%,100%{transform:translate(-2px,0);clip-path:inset(0 0 0 0)}88%{transform:translate(-6px,1px);clip-path:inset(12% 0 58% 0)}91%{transform:translate(2px,-1px);clip-path:inset(62% 0 8% 0)}94%{transform:translate(-5px,0);clip-path:inset(34% 0 40% 0)}}@keyframes nc-glitch-b{0%,84%,100%{transform:translate(2px,0);clip-path:inset(0 0 0 0)}87%{transform:translate(6px,-1px);clip-path:inset(48% 0 22% 0)}90%{transform:translate(-2px,1px);clip-path:inset(6% 0 70% 0)}95%{transform:translate(5px,0);clip-path:inset(72% 0 4% 0)}}`

/**
 * Display text with a pink/teal split and an occasional glitch flicker. Use once, for a
 * headline or a "GAME OVER"-style moment. Static for reduced motion. New component — not part of stock shadcn/ui.
 */
function GlitchText({
  as: Tag = "span",
  text,
  animate = true,
  className,
  ...props
}: Omit<React.HTMLAttributes<HTMLElement>, "children"> & {
  as?: "span" | "h1" | "h2" | "h3" | "p"
  text: string
  animate?: boolean
}) {
  const layer = "pointer-events-none absolute inset-0 select-none motion-reduce:[animation:none]"
  return (
    <Tag data-slot="glitch-text" className={cn("relative inline-block font-display uppercase leading-none", className)} {...props}>
      <style href="nc-glitch" precedence="default">
        {KEYFRAMES}
      </style>
      <span className="relative z-[1]">{text}</span>
      <span
        aria-hidden
        className={cn(layer, "text-primary [transform:translate(-2px,0)]")}
        style={animate ? { animation: "nc-glitch-a 3.2s steps(1,end) infinite" } : undefined}
      >
        {text}
      </span>
      <span
        aria-hidden
        className={cn(layer, "text-secondary [transform:translate(2px,0)]")}
        style={animate ? { animation: "nc-glitch-b 3.2s steps(1,end) infinite" } : undefined}
      >
        {text}
      </span>
    </Tag>
  )
}

export { GlitchText }
