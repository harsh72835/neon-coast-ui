"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"

/** Night (dark) is the default. The choice is kept in localStorage and applied before paint by the script in app/layout.tsx. */
export function ThemeToggle() {
  const [night, setNight] = React.useState(true)
  React.useEffect(() => {
    setNight(document.documentElement.classList.contains("dark"))
  }, [])
  const toggle = () => {
    const next = !night
    setNight(next)
    document.documentElement.classList.toggle("dark", next)
    try {
      localStorage.setItem("neon-coast-theme", next ? "night" : "day")
    } catch {}
  }
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label={night ? "Switch to Day theme" : "Switch to Night theme"}>
      {night ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      )}
    </Button>
  )
}
