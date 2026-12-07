import type { Metadata } from "next"

import { CodeBlock } from "@/components/docs/code-block"
import { DocHeader, H2 } from "@/components/docs/doc-header"
import { Pager } from "@/components/docs/pager"
import { social } from "@/lib/site"
import { readSource } from "@/lib/source"

export const metadata: Metadata = { title: "Theming", ...social("Theming", "The Neon Coast tokens, Night and Day themes, fonts and glow utilities, and how to change them.") }

const tokens: [string, string][] = [
  ["background", "Page"],
  ["card", "Panels and cards"],
  ["muted", "Quiet surfaces"],
  ["border", "Hairlines"],
  ["input", "Control edges"],
  ["primary", "Hot pink — main action, focus"],
  ["secondary", "Teal — links, labels"],
  ["accent", "Orange — highlights"],
  ["destructive", "Errors"],
  ["health", "HUD health"],
  ["armor", "HUD armor"],
]

const utilities: [string, string][] = [
  ["bg-sunset", "Gold → orange → pink gradient. Once per view."],
  ["bg-dusk", "Deep violet sky gradient for heroes."],
  ["text-sunset", "Gradient text for one word or number."],
  ["border-sunset", "Gradient border."],
  ["neon-text", "Pink glow for script lines."],
]

export default async function ThemingPage() {
  const css = await readSource("app/globals.css")
  return (
    <article>
      <DocHeader eyebrow="Getting started" title="Theming" description="Neon Coast keeps shadcn/ui's token names, so every component reads the same CSS variables. Night lives in .dark, Day in :root.">
        <p>
          <a href="/themes" className="font-semibold text-primary hover:underline">Open the theme customiser →</a>
        </p>
      </DocHeader>
      <H2 id="colors">Colors</H2>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {tokens.map(([name, use]) => (
          <li key={name} className="overflow-hidden rounded-lg border-2 border-border bg-card">
            <div className="h-16 border-b border-border" style={{ background: `var(--${name})` }} />
            <div className="p-3">
              <p className="font-mono text-sm">--{name}</p>
              <p className="text-xs text-muted-foreground">{use}</p>
            </div>
          </li>
        ))}
      </ul>
      <H2 id="fonts">Fonts</H2>
      <p className="mt-4 text-muted-foreground">
        All four are open-licensed and ship with the theme as self-hosted <code className="font-mono text-foreground">@fontsource</code> packages, so they load from your
        own app with no third-party request.
      </p>
      <div className="mt-6 grid gap-3 rounded-lg border-2 border-border bg-card p-6">
        <p className="font-display text-5xl uppercase">Bebas Neue — display</p>
        <p className="text-lg">Inter — body text and UI</p>
        <p className="font-mono">JetBrains Mono — numbers and code</p>
        <p className="font-script text-4xl text-primary neon-text">Yellowtail — one script line</p>
      </div>
      <H2 id="utilities">Utilities</H2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {utilities.map(([u, d]) => (
          <li key={u} className="flex items-center gap-4 rounded-lg border-2 border-border bg-card p-3">
            <span className={`grid size-12 shrink-0 place-items-center rounded-md ${u === "text-sunset" || u === "neon-text" ? "bg-muted font-display text-2xl " + u : u === "border-sunset" ? "border-sunset border-2" : u}`}>
              {u === "text-sunset" || u === "neon-text" ? "Aa" : null}
            </span>
            <span>
              <span className="block font-mono text-sm">{u}</span>
              <span className="text-xs text-muted-foreground">{d}</span>
            </span>
          </li>
        ))}
      </ul>
      <H2 id="css">The CSS</H2>
      <p className="mt-3 text-muted-foreground">This is what the theme item adds. Edit the variables to make it yours.</p>
      <CodeBlock className="mt-6" lang="css" code={css} title="app/globals.css" />
      <Pager href="/docs/theming" />
    </article>
  )
}
