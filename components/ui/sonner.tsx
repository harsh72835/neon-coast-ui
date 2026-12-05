"use client"

import * as React from "react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"

import { HudToast } from "@/components/ui/hud-toast"

/**
 * Neon Coast Toaster. Mount once (e.g. in app/layout.tsx): <Toaster />
 * Plain `toast("…")` calls pick up the palette through the CSS variables;
 * `notify({...})` renders the full HudToast card.
 */
function Toaster({ theme = "dark", ...props }: ToasterProps) {
  return (
    <Sonner
      theme={theme}
      position="top-right"
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--card)",
          "--normal-text": "var(--card-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          title: "font-display text-lg uppercase tracking-[0.05em]",
          description: "text-muted-foreground",
        },
      }}
      {...props}
    />
  )
}

type NotifyOptions = Omit<React.ComponentProps<typeof HudToast>, "onDismiss"> & {
  /** ms; Sonner's default is 4000. */
  duration?: number
}

function notify({ duration, ...card }: NotifyOptions) {
  return toast.custom(
    (id) => (
      <HudToast
        {...card}
        action={
          card.action && {
            label: card.action.label,
            onClick: () => {
              card.action!.onClick()
              toast.dismiss(id)
            },
          }
        }
        onDismiss={() => toast.dismiss(id)}
      />
    ),
    { duration }
  )
}

export { Toaster, notify, toast }
