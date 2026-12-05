import Link from "next/link"

import { docsPages } from "@/lib/docs"

export function Pager({ href }: { href: string }) {
  const i = docsPages.findIndex((p) => p.href === href)
  const prev = i > 0 ? docsPages[i - 1] : null
  const next = i >= 0 && i < docsPages.length - 1 ? docsPages[i + 1] : null
  const cls = "grid gap-1 rounded-lg border-2 border-border p-4 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  return (
    <nav aria-label="Pages" className="mt-16 grid gap-4 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className={cls}>
          <span className="text-xs text-muted-foreground">← Previous</span>
          <span className="font-display text-xl uppercase">{prev.title}</span>
        </Link>
      ) : <span />}
      {next && (
        <Link href={next.href} className={`${cls} text-right`}>
          <span className="text-xs text-muted-foreground">Next →</span>
          <span className="font-display text-xl uppercase">{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
