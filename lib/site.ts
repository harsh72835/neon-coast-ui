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

/** Title + description for social cards (Open Graph and X), so shared links show the page, not just the site name. */
export function social(title: string, description: string = siteConfig.description) {
  const full = `${title} · ${siteConfig.name}`
  return {
    openGraph: { title: full, description, siteName: siteConfig.name, type: "website" as const },
    twitter: { card: "summary_large_image" as const, title: full, description },
  }
}

export const registryItemUrl = (name: string) => `${siteUrl()}/r/${name}.json`
