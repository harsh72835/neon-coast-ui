import type { Metadata } from "next"

import { BlockViewer } from "@/components/docs/block-viewer"
import { CodeBlock } from "@/components/docs/code-block"
import { Badge } from "@/components/ui/badge"
import { blockCategories, blocks } from "@/lib/docs"
import { registryItemUrl, social } from "@/lib/site"
import { readSource } from "@/lib/source"

export const metadata: Metadata = {
  title: "Blocks",
  description: "Whole pages built from Neon Coast components — dashboards, auth, landing, pricing, settings, a game menu and an in-game HUD. Install one with a single command.",
  ...social("Blocks", "Whole pages, one command: dashboards, auth, landing, pricing, settings, a game menu and a playable game HUD."),
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-")

export default async function BlocksPage() {
  const rendered = await Promise.all(
    blocks.map(async (b) => {
      // Component first, then the route file that renders it.
      const files = await Promise.all(
        [...b.files].reverse().map(async (f) => {
          // The page file lands at the block's route in your project; show it under that name.
          const path = f.endsWith("/page.tsx") ? b.route : f
          return { path, code: <CodeBlock code={await readSource(f)} title={path} /> }
        })
      )
      return { ...b, files }
    })
  )

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="grid max-w-3xl gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">Blocks</p>
        <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-[0.02em] sm:text-7xl">Whole pages, one command</h1>
        <p className="text-lg text-muted-foreground">
          Blocks are complete pages built from Neon Coast components. Each one adds a route to your app plus the component behind it, and pulls in
          every component it uses. Swap the sample copy and wire up your data. Variants of the same page (login-01, login-02) install to the same
          route, so the CLI asks before overwriting.
        </p>
        <p className="text-sm text-muted-foreground">
          New project? Add the theme on its own first —{" "}
          <a href="/docs/installation" className="text-primary underline-offset-4 hover:underline">see Installation</a>. Without it a block keeps your current colors.
        </p>
        <nav aria-label="Block categories" className="flex flex-wrap gap-2 pt-2">
          {blockCategories.map((c) => (
            <a
              key={c}
              href={`#${anchor(c)}`}
              className="rounded-md border-2 border-border px-3 py-1 font-display text-lg uppercase tracking-[0.06em] text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {c}
            </a>
          ))}
        </nav>
      </header>

      {blockCategories.map((c) => (
        <section key={c} id={anchor(c)} aria-labelledby={`${anchor(c)}-title`} className="mt-16 scroll-mt-24">
          <h2 id={`${anchor(c)}-title`} className="border-b-2 border-border pb-3 font-display text-4xl uppercase tracking-[0.03em]">{c}</h2>
          <div className="mt-8 grid gap-16">
            {rendered
              .filter((b) => b.category === c)
              .map((b) => (
                <article key={b.slug} id={b.slug} aria-labelledby={`${b.slug}-title`} className="grid scroll-mt-24 gap-4">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 id={`${b.slug}-title`} className="font-display text-3xl uppercase tracking-[0.04em]">
                      <a href={`#${b.slug}`} className="hover:text-primary">{b.name}</a>
                    </h3>
                    <code className="font-mono text-xs text-muted-foreground">{b.slug}</code>
                    {b.isNew && <Badge>New</Badge>}
                  </div>
                  <p className="max-w-2xl text-muted-foreground">{b.description}</p>
                  <CodeBlock lang="bash" code={`npx shadcn@latest add ${registryItemUrl(b.slug)}`} />
                  <BlockViewer slug={b.slug} title={b.name} files={b.files} />
                </article>
              ))}
          </div>
        </section>
      ))}
    </div>
  )
}
