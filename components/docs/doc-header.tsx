import type * as React from "react"

export function DocHeader({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description: string; children?: React.ReactNode }) {
  return (
    <header className="grid gap-3 border-b border-border pb-8">
      {eyebrow && <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">{eyebrow}</p>}
      <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-[0.02em]">{title}</h1>
      <p className="max-w-2xl text-lg text-muted-foreground">{description}</p>
      {children}
    </header>
  )
}

export function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-14 scroll-mt-24 font-display text-4xl uppercase tracking-[0.03em]">
      <a href={`#${id}`} className="hover:text-primary">{children}</a>
    </h2>
  )
}
