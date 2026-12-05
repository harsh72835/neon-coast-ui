import Link from "next/link"

import { ThemeToggle } from "@/components/docs/theme-toggle"
import { MobileNav } from "@/components/site/mobile-nav"
import { Logo } from "@/components/site/logo"
import { Search, type SearchSection } from "@/components/site/search"
import { blocks, components, docsNav } from "@/lib/docs"
import { siteConfig } from "@/lib/site"

const links = [
  { href: "/docs", label: "Docs" },
  { href: "/docs/components/button", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/docs/theming", label: "Theming" },
  { href: "/themes", label: "Themes" },
]

// Only titles, links and one-line descriptions go to the browser, not the whole registry.
const descriptions = new Map(components.map((c) => [`/docs/components/${c.slug}`, c.description]))
const searchSections: SearchSection[] = [
  ...docsNav.map((s) => ({
    title: s.title,
    items: s.items.map((i) => ({ title: i.title, href: i.href, isNew: i.isNew, description: descriptions.get(i.href) })),
  })),
  { title: "Blocks", items: blocks.map((b) => ({ title: b.name, href: `/blocks#${b.slug}`, isNew: b.isNew, description: b.description })) },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/65">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-6 px-4 sm:px-6">
        <MobileNav />
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-md px-3 py-2 font-display text-lg uppercase tracking-[0.06em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Search sections={searchSections} className="mr-1 w-36 sm:w-56 lg:w-72" />
          {siteConfig.github && (
            <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub repository" className="grid size-9 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
              </svg>
            </a>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
