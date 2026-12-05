export const siteConfig = {
  name: "Neon Coast",
  description:
    "A neon-sunset theme and game-HUD components for shadcn/ui. Open source. Copy, paste or install with the shadcn CLI.",
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
}

/** Public URL of this site; used in the install commands and registry. */
export function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return "http://localhost:3000"
}

export const registryItemUrl = (name: string) => `${siteUrl()}/r/${name}.json`
