import type * as React from "react"

import { DocsSidebar } from "@/components/docs/docs-sidebar"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-screen-2xl flex-1 gap-10 px-4 sm:px-6">
      <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 overflow-y-auto pt-8 md:block">
        <DocsSidebar />
      </aside>
      <main className="min-w-0 flex-1 py-10 lg:max-w-4xl">{children}</main>
    </div>
  )
}
