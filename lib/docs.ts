import data from "@/lib/registry-data.json"

export type PropDoc = { name: string; type: string; default: string; description: string }
export type ComponentDoc = {
  slug: string
  name: string
  group: string
  description: string
  files: string[]
  dependencies: string[]
  registryDependencies: string[]
  usage: string
  props: PropDoc[]
  isNew?: boolean
}

export const componentGroups: string[] = data.groups
export const components: ComponentDoc[] = data.components as ComponentDoc[]

/** A block: a whole page (route + one component file) installed with one command. */
export type BlockDoc = {
  slug: string
  name: string
  category: string
  description: string
  /** Where the page lands in the user's project, e.g. app/dashboard/page.tsx */
  route: string
  files: string[]
  dependencies: string[]
  isNew?: boolean
}

export const blockCategories: string[] = data.blockCategories
export const blocks: BlockDoc[] = data.blocks as BlockDoc[]

export function getBlock(slug: string) {
  return blocks.find((b) => b.slug === slug)
}

export function getComponent(slug: string) {
  return components.find((c) => c.slug === slug)
}

export type NavItem = { title: string; href: string; isNew?: boolean }
export type NavSection = { title: string; items: NavItem[] }

export const docsNav: NavSection[] = [
  {
    title: "Getting started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Theming", href: "/docs/theming" },
      { title: "Theme customiser", href: "/themes" },
      { title: "Blocks", href: "/blocks", isNew: true },
    ],
  },
  ...componentGroups.map((g) => ({
    title: g,
    items: components
      .filter((c) => c.group === g)
      .map((c) => ({ title: c.name, href: `/docs/components/${c.slug}`, isNew: c.isNew })),
  })),
]

/** Flat, ordered list of every docs page, for previous/next links. */
export const docsPages: NavItem[] = docsNav.flatMap((s) => s.items)
