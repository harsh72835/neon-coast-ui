"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { docsNav } from "@/lib/docs"
import { cn } from "@/lib/utils"

export function MobileNav() {
  const [open, setOpen] = React.useState(false)
  const pathname = usePathname()
  React.useEffect(() => setOpen(false), [pathname])
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h10" />
          </svg>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[85vw] max-w-xs overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Docs" className="grid gap-6 px-4 pb-8">
          {docsNav.map((s) => (
            <div key={s.title} className="grid gap-1">
              <p className="font-display text-base uppercase tracking-[0.08em] text-secondary">{s.title}</p>
              {s.items.map((i) => (
                <Link key={i.href} href={i.href} className={cn("rounded-md px-2 py-1.5 text-sm", pathname === i.href ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground")}>
                  {i.title}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
