import { clip, ogContentType, ogImage, ogSize } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Neon Coast blocks — whole pages, one command"

export default async function Image() {
  return ogImage({
    eyebrow: "10 blocks",
    title: "Whole pages, one command",
    description: "Dashboards, sign-in, landing, pricing, settings, a game menu and a playable game HUD.",
  })
}
