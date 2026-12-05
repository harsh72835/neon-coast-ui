import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const tileVariants = cva(
  "grid size-9 shrink-0 place-items-center rounded-md [&_svg]:size-5",
  {
    variants: {
      tone: {
        info: "bg-secondary text-secondary-foreground",
        success: "bg-health text-on-sunset",
        reward: "bg-sunset text-on-sunset",
        warning: "bg-sunset-gold text-on-sunset",
        error: "bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: { tone: "info" },
  }
)

const DEFAULT_ICONS: Record<NonNullable<VariantProps<typeof tileVariants>["tone"]>, string> = {
  info: "M12 8h.01M11 12h1v5h1",
  success: "M5 12.5l4.5 4.5L19 7.5",
  reward: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z",
  warning: "M12 4l9 16H3z M12 10v4 M12 17h.01",
  error: "M6 6l12 12 M18 6L6 18",
}

/**
 * A notification card: a coloured icon tile, a display-face title, one line of detail
 * and an optional action. Use it inside Sonner via `notify()` (see sonner.tsx),
 * or on its own in a notification list.
 * New component — not part of stock shadcn/ui.
 */
function HudToast({
  title,
  description,
  tone,
  icon,
  action,
  onDismiss,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> &
  VariantProps<typeof tileVariants> & {
    title: React.ReactNode
    description?: React.ReactNode
    /** Replaces the tone's default icon. */
    icon?: React.ReactNode
    action?: { label: string; onClick: () => void }
    onDismiss?: () => void
  }) {
  const t = tone ?? "info"
  return (
    <div
      data-slot="hud-toast"
      className={cn(
        "flex w-80 items-start gap-3 rounded-lg border border-border bg-card p-3 text-card-foreground shadow-[0_12px_32px_-12px_var(--sunset-violet)]",
        className
      )}
      {...props}
    >
      <span className={tileVariants({ tone: t })} aria-hidden>
        {icon ?? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            {t === "info" && <circle cx="12" cy="12" r="9" />}
            <path d={DEFAULT_ICONS[t]} />
          </svg>
        )}
      </span>
      <div className="min-w-0 flex-1">
        <div className="font-display text-lg uppercase leading-tight tracking-[0.05em]">{title}</div>
        {description && <div className="text-sm text-muted-foreground">{description}</div>}
        {action && (
          <button
            type="button"
            onClick={action.onClick}
            className="mt-1.5 rounded-sm font-display text-base uppercase tracking-[0.08em] text-secondary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            {action.label}
          </button>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="size-3.5 fill-none stroke-current" strokeWidth={2.5} strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
          <span className="sr-only">Dismiss</span>
        </button>
      )}
    </div>
  )
}

export { HudToast }
