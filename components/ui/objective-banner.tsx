import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const titleVariants = cva("font-script text-5xl leading-tight", {
  variants: {
    tone: {
      success: "text-sunset",
      failure: "text-destructive neon-text",
      info: "text-secondary neon-text",
    },
  },
  defaultVariants: { tone: "success" },
})

/**
 * Full-width announcement for a finished goal, level-up or failure.
 * Pair it with a short-lived toast/timer; it is not dismissable by itself.
 * New component — not part of stock shadcn/ui.
 */
function ObjectiveBanner({
  title,
  subtitle,
  reward,
  tone,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof titleVariants> & {
    title: React.ReactNode
    subtitle?: React.ReactNode
    /** Short value shown in the HUD font, e.g. "+$12,500". */
    reward?: React.ReactNode
  }) {
  return (
    <div
      data-slot="objective-banner"
      // Always rendered on the night palette so the sunset title keeps its contrast in Day.
      data-theme="night"
      role="status"
      aria-live="polite"
      className={cn(
        "dark relative flex w-full flex-col items-center gap-1 overflow-hidden rounded-xl bg-background/85 px-6 py-5 text-center backdrop-blur",
        "before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-sunset after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-sunset",
        className
      )}
      {...props}
    >
      <div className={titleVariants({ tone })}>{title}</div>
      {subtitle && (
        <div className="font-display text-xl uppercase tracking-[0.08em] text-foreground">
          {subtitle}
        </div>
      )}
      {reward && (
        <div className="font-mono text-sm font-bold text-accent">{reward}</div>
      )}
    </div>
  )
}

export { ObjectiveBanner }
