import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { blockPages } from "@/blocks"
import { blocks, getBlock } from "@/lib/docs"

// Full-screen block previews, loaded in the iframes on /blocks. The site header and footer are hidden here.
export const dynamicParams = false

export function generateStaticParams() {
  return blocks.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBlock((await params).slug)
  return b ? { title: `${b.name} block`, description: b.description, robots: { index: false } } : {}
}

export default async function ViewBlock({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const Page = blockPages[slug]
  if (!Page) notFound()
  return <Page />
}
