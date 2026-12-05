"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { docsNav } from "@/lib/docs"
import { cn } from "@/lib/utils"

export function DocsSidebar() {
  const pathname = usePathname()
  return (
    <nav aria-label="Docs" className="grid gap-7 pb-10">
      {docsNav.map((s) => (
        <div key={s.title} className="grid gap-1">
          <p className="px-3 pb-1 font-display text-lg uppercase tracking-[0.08em] text-secondary">{s.title}</p>
          {s.items.map((i) => {
            const active = pathname === i.href
            return (
              <Link
                key={i.href}
                href={i.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "bg-primary font-semibold text-primary-foreground shadow-[0_0_14px_color-mix(in_oklab,var(--primary)_45%,transparent)]" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {i.title}
                {i.isNew && !active && <span className="rounded bg-secondary/15 px-1.5 font-mono text-[10px] uppercase text-secondary">New</span>}
              </Link>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
