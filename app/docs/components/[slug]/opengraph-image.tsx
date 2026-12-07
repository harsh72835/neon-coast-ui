import { components, getComponent } from "@/lib/docs"
import { clip, ogContentType, ogImage, ogSize } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Neon Coast component for shadcn/ui"

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const c = getComponent((await params).slug)
  return ogImage({
    eyebrow: c ? `${c.group} · component` : "Component",
    title: c?.name ?? "Neon Coast",
    description: clip(c?.description ?? ""),
  })
}
