import Link from "next/link"

import { Logo } from "@/components/site/logo"
import { components } from "@/lib/docs"
import { siteConfig } from "@/lib/site"

const game = components.filter((c) => c.group === "Game HUD").length
const web = components.length - game

export function SiteFooter() {
  const cols = [
    { title: "Docs", links: [["Introduction", "/docs"], ["Installation", "/docs/installation"], ["Theming", "/docs/theming"]] },
    { title: "Popular", links: [["Button", "/docs/components/button"], ["Data Table", "/docs/components/data-table"], ["Sidebar", "/docs/components/sidebar"], ["Heat Meter", "/docs/components/heat-meter"]] },
    { title: "Registry", links: [["registry.json", "/r/registry.json"], ["Theme item", "/r/neon-coast.json"], ["Everything", "/r/all.json"]] },
  ]
  return (
    <footer className="relative mt-24 overflow-hidden border-t-2 border-input bg-card">
      <div aria-hidden className="h-1 bg-sunset" />
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="grid content-start gap-4">
          <Logo />
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            A neon-sunset theme for shadcn/ui: {web} web components and {game} game-HUD pieces. Copy the code or install with one command.
          </p>
          <Link href="/docs/components/button" className="text-sm font-semibold text-primary hover:underline">
            All {components.length} components →
          </Link>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title} className="grid content-start gap-2">
            <p className="font-display text-lg uppercase tracking-[0.08em] text-secondary">{c.title}</p>
            {c.links.map(([label, href]) => (
              <Link key={href} href={href} className="text-sm text-muted-foreground hover:text-foreground">
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-muted-foreground sm:px-6">
          <p>
            Built on <a className="underline hover:text-foreground" href="https://ui.shadcn.com" target="_blank" rel="noreferrer">shadcn/ui</a>. An original fan theme, not affiliated with any game studio.
          </p>
          <p className="font-mono">
            MIT{siteConfig.github ? <> · <a className="underline hover:text-foreground" href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a></> : null}
          </p>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none absolute right-8 top-8 hidden -rotate-6 font-script text-6xl text-primary/80 neon-text lg:block">
        see you on the coast
      </p>
    </footer>
  )
}
