"use client"

import type * as React from "react"
import { usePathname } from "next/navigation"

/** Hides the site header and footer on the full-screen block previews (/view/<slug>). */
export function SiteChrome({ header, footer, children }: { header: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }) {
  const bare = usePathname()?.startsWith("/view/")
  return (
    <>
      {!bare && header}
      <div id="main" className="flex flex-1 flex-col">{children}</div>
      {!bare && footer}
    </>
  )
}
