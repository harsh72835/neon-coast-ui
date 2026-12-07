import type { Metadata } from "next"
import Link from "next/link"

import { DocHeader, H2 } from "@/components/docs/doc-header"
import { Pager } from "@/components/docs/pager"
import { components } from "@/lib/docs"
import { social } from "@/lib/site"

export const metadata: Metadata = { title: "Introduction", ...social("Docs") }

export default function IntroPage() {
  const game = components.filter((c) => c.group === "Game HUD").length
  return (
    <article>
      <DocHeader eyebrow="Getting started" title="Introduction" description="Neon Coast is a neon-sunset theme for shadcn/ui, plus a set of game-HUD components. It is not a package you install from npm: like shadcn/ui, every component is copied into your project as source you own." />
      <div className="mt-8 grid gap-4 text-base leading-7 text-muted-foreground [&_strong]:text-foreground">
        <p>
          You get <strong>{components.length - game} web components</strong> — the full shadcn/ui set with a Night (default) and Day theme — and <strong>{game} game-HUD pieces</strong> such as a heat meter, money counter and minimap frame.
        </p>
        <p>Every component keeps the shadcn/ui API, so existing shadcn code keeps working when you swap a file for its Neon Coast version.</p>
      </div>
      <H2 id="how">How it works</H2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          ["1 · Theme", "Add the neon-coast theme item: colors, fonts, glow utilities and animations."],
          ["2 · Components", "Add components one by one with the shadcn CLI, or copy them from these pages."],
          ["3 · Remix", "The code is in your repo. Change anything; there's nothing to upgrade."],
        ].map(([t, d]) => (
          <li key={t} className="rounded-lg border-2 border-border bg-card p-5">
            <p className="font-display text-2xl uppercase text-primary">{t}</p>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10">
        <Link href="/docs/installation" className="font-semibold text-primary hover:underline">Go to installation →</Link>
      </p>
      <Pager href="/docs" />
    </article>
  )
}
