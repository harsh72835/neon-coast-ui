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
  // Local dev: show the real install URL. To test your own unreleased registry, set NEXT_PUBLIC_SITE_URL=http://localhost:<port> in .env.local.
  return "https://neon-coast-ui.vercel.app"
}

export const registryItemUrl = (name: string) => `${siteUrl()}/r/${name}.json`
