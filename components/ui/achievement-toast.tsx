import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * "Achievement unlocked" banner with a trophy tile, rarity colour, points and optional progress.
 * Show it on its own or inside Sonner with toast.custom(() => <AchievementToast … />).
 * New component — not part of stock shadcn/ui.
 */
const achievementToastVariants = cva("", {
  variants: {
    rarity: {
      common: "[--nc-r:var(--secondary)]",
      rare: "[--nc-r:var(--armor)]",
      epic: "[--nc-r:var(--sunset-violet)]",
      legendary: "[--nc-r:var(--accent)]",
    },
  },
  defaultVariants: { rarity: "common" },
})

function AchievementToast({
  title,
  description,
  points,
  rarity = "common",
  icon,
  progress,
  heading,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof achievementToastVariants> & {
    title: React.ReactNode
    description?: React.ReactNode
    /** e.g. 50 → "+50 XP". Pass a string for custom text. */
    points?: number | string
    icon?: React.ReactNode
    /** Shows a bar instead of "unlocked", e.g. { value: 12, max: 20 }. */
    progress?: { value: number; max: number }
    /** Overrides the small heading ("Achievement unlocked" / "Achievement progress"). */
    heading?: React.ReactNode
  }) {
  const r = rarity ?? "common"
  const pct = progress ? Math.min(100, (progress.value / progress.max) * 100) : 100
  return (
    <div
      data-slot="achievement-toast"
      data-rarity={r}
      role="status"
      className={cn(
        achievementToastVariants({ rarity: r }),
        "relative flex w-[22rem] max-w-full items-center gap-3 overflow-hidden rounded-xl border-2 border-[var(--nc-r)] bg-card p-3 pr-4 text-card-foreground shadow-[0_0_24px_-4px_var(--nc-r)]",
        className
      )}
      {...props}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-[var(--nc-r)]" />
      <span
        aria-hidden
        className={cn("grid size-14 shrink-0 -rotate-6 place-items-center rounded-lg text-on-sunset shadow-[3px_3px_0_var(--foreground)] [&_svg]:size-7", r === "legendary" ? "bg-sunset" : "bg-[var(--nc-r)]")}
      >
        {icon ?? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
          </svg>
        )}
      </span>
      <div className="grid min-w-0 flex-1 gap-0.5">
        <p className="truncate font-display text-xs uppercase tracking-[0.16em] text-[var(--nc-r)]">
          {heading ?? (progress ? "In progress" : "Unlocked")}
          <span className="sr-only"> ({r})</span>
        </p>
        <p className="truncate font-display text-xl uppercase leading-tight tracking-[0.04em]">{title}</p>
        {description && <p className="line-clamp-2 text-xs text-muted-foreground">{description}</p>}
        {progress && (
          <div className="mt-1 flex items-center gap-2">
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <span className="block h-full rounded-full bg-[var(--nc-r)]" style={{ width: `${pct}%` }} />
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {progress.value}/{progress.max}
            </span>
          </div>
        )}
      </div>
      <span aria-hidden className="grid shrink-0 self-start justify-items-end gap-0.5 text-right">
        {points !== undefined && <span className="font-mono text-sm font-bold text-[var(--nc-r)]">{typeof points === "number" ? `+${points} XP` : points}</span>}
        <span className="font-mono text-[10px] uppercase text-muted-foreground">{r}</span>
      </span>
    </div>
  )
}

export { AchievementToast, achievementToastVariants }
