import { clip, ogContentType, ogImage, ogSize } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Neon Coast — neon-sunset components and game-HUD pieces for shadcn/ui"

export default async function Image() {
  return ogImage({
    eyebrow: "UI kit for shadcn/ui",
    title: "Build apps that glow after dark",
    description: "91 components, 19 game-HUD pieces and 10 full-page blocks. Install with one command.",
  })
}
