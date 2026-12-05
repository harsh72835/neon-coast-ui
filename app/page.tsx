import Link from "next/link"

import { CodeBlock } from "@/components/docs/code-block"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { componentGroups, components } from "@/lib/docs"
import { registryItemUrl } from "@/lib/site"

const stickers = [
  { text: "shadcn/ui compatible", cls: "bg-primary text-primary-foreground -rotate-3" },
  { text: "Night + Day themes", cls: "bg-secondary text-[#04201d] rotate-2" },
  { text: "Copy, paste, own it", cls: "bg-[#ffd447] text-[#2a1800] -rotate-1" },
]

export default function HomePage() {
  const game = components.filter((c) => c.group === "Game HUD").length
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-dusk opacity-60" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:56px_56px] opacity-25 [mask-image:linear-gradient(to_top,black,transparent)] [transform:perspective(500px)_rotateX(55deg)] origin-bottom" />
        <div className="relative mx-auto grid max-w-screen-2xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:py-28">
          <div className="grid gap-7">
            <div className="flex flex-wrap gap-3">
              {stickers.map((s) => (
                <span key={s.text} className={`rounded-md border-2 border-foreground px-3 py-1 font-display text-base uppercase tracking-[0.06em] shadow-[3px_3px_0_var(--foreground)] ${s.cls}`}>
                  {s.text}
                </span>
              ))}
            </div>
            <h1 className="font-display text-6xl uppercase leading-[0.88] tracking-[0.02em] sm:text-8xl xl:text-9xl">
              Build apps that <span className="text-sunset">glow</span> after dark
            </h1>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground">
              A neon-sunset theme and game-HUD components for <strong className="text-foreground">shadcn/ui</strong>. Install them with one command, or copy the code. It’s yours to remix.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="sunset" size="lg">
                <Link href="/docs/installation">Get started</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/docs/components/button">Browse components</Link>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="aspect-[2/1] w-full rounded-t-full bg-sunset [mask-image:linear-gradient(#000_0_50%,transparent_50%_54%,#000_54%_65%,transparent_65%_70%,#000_70%_79%,transparent_79%_86%,#000_86%_92%,transparent_92%)]" />
            <p aria-hidden className="absolute -top-8 right-0 -rotate-6 font-script text-5xl text-primary neon-text">Vice nights</p>
          </div>
        </div>
      </section>

      {/* Install */}
      <section className="mx-auto grid max-w-screen-2xl gap-6 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div className="grid gap-3">
          <h2 className="font-display text-5xl uppercase leading-none">One command</h2>
          <p className="text-muted-foreground">
            Add the theme to any shadcn project, then pull in components as you need them. Every file lands in your repo as source you own.
          </p>
        </div>
        <div className="grid gap-3">
          <CodeBlock lang="bash" code={`npx shadcn@latest add ${registryItemUrl("neon-coast")}`} />
          <CodeBlock lang="bash" code={`npx shadcn@latest add ${registryItemUrl("button")}`} />
        </div>
      </section>

      {/* Showcase */}
      <section className="mx-auto max-w-screen-2xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-6xl uppercase leading-[0.9] sm:text-7xl">
            {components.length} components
          </h2>
          <p className="max-w-md text-muted-foreground">
            The full shadcn/ui web set restyled, plus {game} game-HUD originals: heat meter, money counter, minimap and more.
          </p>
        </div>
        <div className="mt-10 grid gap-10">
          {componentGroups.map((g) => (
            <div key={g} className="grid gap-4">
              <h3 className="font-display text-2xl uppercase tracking-[0.08em] text-secondary">{g}</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {components
                  .filter((c) => c.group === g)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/docs/components/${c.slug}`}
                        className="group flex h-full flex-col gap-2 rounded-lg border-2 border-border bg-card p-4 transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_0_0_1px_var(--primary),0_0_18px_color-mix(in_oklab,var(--primary)_45%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-display text-xl uppercase tracking-[0.04em] group-hover:text-primary">{c.name}</span>
                          {c.isNew && <Badge>New</Badge>}
                        </span>
                        <span className="line-clamp-2 text-sm text-muted-foreground">{c.description}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
