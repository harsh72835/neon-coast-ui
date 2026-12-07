import { clip, ogContentType, ogImage, ogSize } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Neon Coast docs"

export default async function Image() {
  return ogImage({
    eyebrow: "Docs",
    title: "Neon Coast for shadcn/ui",
    description: clip("Install the theme, add components with the shadcn CLI, and make it yours. Works with Next.js, Vite, Remix and Astro."),
  })
}
