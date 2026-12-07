import type * as React from "react"

import type { Metadata, Viewport } from "next"

import "./globals.css"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteChrome } from "@/components/site/site-chrome"
import { SiteHeader } from "@/components/site/site-header"
import { Toaster } from "@/components/ui/sonner"
import { siteConfig, siteUrl } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${siteConfig.name} — neon-sunset components for shadcn/ui`, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { title: siteConfig.name, description: siteConfig.description, siteName: siteConfig.name, type: "website" },
  twitter: { card: "summary_large_image", title: siteConfig.name, description: siteConfig.description },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0818" },
    { media: "(prefers-color-scheme: light)", color: "#fff6ef" },
  ],
}

// Night is the default; a saved "day" choice is applied before first paint to avoid a flash.
// The storage listener keeps the block preview iframes on /blocks in step with the toggle on the parent page.
const themeScript = `try{if(localStorage.getItem("neon-coast-theme")==="day")document.documentElement.classList.remove("dark");addEventListener("storage",function(e){if(e.key==="neon-coast-theme")document.documentElement.classList.toggle("dark",e.newValue!=="day")})}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
          Skip to content
        </a>
        <SiteChrome header={<SiteHeader />} footer={<SiteFooter />}>
          {children}
        </SiteChrome>
        <Toaster />
      </body>
    </html>
  )
}
