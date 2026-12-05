import * as React from "react"

import { cn } from "@/lib/utils"

const KEYFRAMES = `@keyframes nc-marquee-x{from{transform:translateX(0)}to{transform:translateX(-50%)}}@keyframes nc-marquee-y{from{transform:translateY(0)}to{transform:translateY(-50%)}}`

/**
 * An endless scrolling ticker for logos, headlines or a HUD news crawl. Pauses on hover and
 * stops for people who prefer reduced motion. New component — not part of stock shadcn/ui.
 */
function Marquee({
  children,
  duration = 30,
  reverse = false,
  pauseOnHover = true,
  vertical = false,
  fade = true,
  gap = "2.5rem",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** Seconds for one full loop. */
  duration?: number
  reverse?: boolean
  pauseOnHover?: boolean
  vertical?: boolean
  /** Fade the edges. */
  fade?: boolean
  gap?: string
}) {
  const track = (hidden: boolean) => (
    <div
      aria-hidden={hidden || undefined}
      className={cn("flex shrink-0 items-center", vertical ? "flex-col" : "flex-row")}
      style={{ gap, [vertical ? "paddingBottom" : "paddingRight"]: gap }}
    >
      {children}
    </div>
  )
  return (
    <div
      data-slot="marquee"
      className={cn(
        "group/marquee relative flex overflow-hidden",
        vertical ? "flex-col" : "flex-row",
        fade && (vertical ? "[mask-image:linear-gradient(transparent,black_12%,black_88%,transparent)]" : "[mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"),
        className
      )}
      {...props}
    >
      <style href="nc-marquee" precedence="default">
        {KEYFRAMES}
      </style>
      <div
        className={cn(
          "flex w-max shrink-0 motion-reduce:[animation:none]",
          vertical ? "h-max w-full flex-col" : "flex-row",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused]"
        )}
        style={{
          animation: `${vertical ? "nc-marquee-y" : "nc-marquee-x"} ${duration}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {track(false)}
        {track(true)}
      </div>
    </div>
  )
}

export { Marquee }
