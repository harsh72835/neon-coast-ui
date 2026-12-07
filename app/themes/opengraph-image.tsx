import { clip, ogContentType, ogImage, ogSize } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Neon Coast theme customiser"

export default async function Image() {
  return ogImage({
    eyebrow: "Theme customiser",
    title: "Make your own sunset",
    description: "Pick a few colors and get a full Night and Day theme, checked for WCAG AA contrast.",
  })
}
