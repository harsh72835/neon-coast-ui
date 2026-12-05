"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"

export type SearchSection = { title: string; items: { title: string; href: string; description?: string; isNew?: boolean }[] }

/** ⌘K / Ctrl+K (or "/") opens a palette of every docs page and component. */
export function Search({ sections, className }: { sections: SearchSection[]; className?: string }) {
  const [open, setOpen] = React.useState(false)
  const [mac, setMac] = React.useState(true)
  const router = useRouter()

  React.useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent))
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "group flex h-10 items-center gap-2 rounded-lg border-2 border-input bg-card/60 pl-3 pr-1.5 text-sm text-muted-foreground outline-none transition-[border-color,box-shadow] hover:border-secondary focus-visible:border-secondary focus-visible:shadow-glow-secondary",
          className
        )}
      >
        <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0 fill-none stroke-secondary" strokeWidth={2.5} strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <span className="hidden flex-1 text-left lg:inline">Search components…</span>
        <span className="flex-1 text-left lg:hidden">Search…</span>
        <Kbd className="hidden sm:inline-flex">{mac ? "⌘" : "Ctrl"} K</Kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search the docs" description="Find a component or docs page">
        <CommandInput placeholder="Search components and docs…" />
        <CommandList className="max-h-[min(60vh,440px)]">
          <CommandEmpty>No results. Try “button” or “heat”.</CommandEmpty>
          {sections.map((s) => (
            <CommandGroup key={s.title} heading={s.title}>
              {s.items.map((i) => (
                <CommandItem key={i.href} value={`${i.title} ${s.title} ${i.description ?? ""}`} onSelect={() => go(i.href)}>
                  <span className="flex-1 truncate">{i.title}</span>
                  {i.isNew && <span className="rounded bg-secondary/15 px-1.5 font-mono text-[10px] uppercase text-secondary">New</span>}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  )
}
