import type { Metadata } from "next"

import { ThemeCustomizer } from "@/components/site/theme-customizer"
import { social } from "@/lib/site"

export const metadata: Metadata = {
  title: "Theme customiser",
  description: "Pick your own Neon Coast colours, preview every component in Night and Day, and copy the CSS.",
  ...social("Theme customiser", "Pick your own Neon Coast colours, preview every component in Night and Day, and copy the CSS."),
}

export default function ThemesPage() {
  return (
    <main className="mx-auto w-full max-w-screen-2xl px-4 py-10 sm:px-6">
      <header className="mb-8 grid gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">Themes</p>
        <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-[0.02em]">
          Make it <span className="text-sunset">yours</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Start from a preset or pick your own colours. Every component updates live in Night and Day; text stays readable automatically. Copy the CSS, or share the link.
        </p>
      </header>
      <ThemeCustomizer />
    </main>
  )
}
