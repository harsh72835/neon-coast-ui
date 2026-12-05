"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const VIEWPORTS = [
  { id: "desktop", label: "Desktop", width: "100%" },
  { id: "tablet", label: "Tablet", width: "768px" },
  { id: "mobile", label: "Mobile", width: "390px" },
] as const

type Viewport = (typeof VIEWPORTS)[number]["id"]

const tabCls = (on: boolean) =>
  cn(
    "relative -mb-px px-3 pb-2 pt-1 font-display text-lg uppercase tracking-[0.06em] outline-none focus-visible:ring-2 focus-visible:ring-ring",
    on ? "text-primary after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-primary" : "text-muted-foreground hover:text-foreground"
  )

/**
 * One block on /blocks: a Preview / Code switcher. The preview is an iframe of /view/<slug> at a
 * chosen viewport width; the code panels are highlighted on the server and passed in.
 */
export function BlockViewer({
  slug,
  title,
  files,
}: {
  slug: string
  title: string
  files: { path: string; code: React.ReactNode }[]
}) {
  const [tab, setTab] = React.useState<"preview" | "code">("preview")
  const [viewport, setViewport] = React.useState<Viewport>("desktop")
  const [file, setFile] = React.useState(0)
  const width = VIEWPORTS.find((v) => v.id === viewport)!.width
  const ids = { preview: `${slug}-preview`, code: `${slug}-code` }

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-end gap-3 border-b border-border">
        <div role="tablist" aria-label={`${title} block`} className="flex gap-1">
          {(["preview", "code"] as const).map((t) => (
            <button key={t} role="tab" type="button" id={`${ids[t]}-tab`} aria-controls={ids[t]} aria-selected={tab === t} onClick={() => setTab(t)} className={tabCls(tab === t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="mb-1.5 ml-auto flex items-center gap-2">
          {tab === "preview" && (
            <div role="radiogroup" aria-label="Preview width" className="hidden items-center gap-0.5 rounded-md border border-border p-0.5 md:flex">
              {VIEWPORTS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={viewport === v.id}
                  onClick={() => setViewport(v.id)}
                  className={cn(
                    "rounded px-2 py-1 font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    viewport === v.id ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}
          <a
            href={`/view/${slug}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground outline-none hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
          >
            Open
            <svg viewBox="0 0 24 24" aria-hidden className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div role="tabpanel" id={ids.preview} aria-labelledby={`${ids.preview}-tab`} hidden={tab !== "preview"}>
        <div className="overflow-hidden rounded-xl border-2 border-border bg-muted/40 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px]">
          <iframe
            src={`/view/${slug}`}
            title={`${title} block preview`}
            loading="lazy"
            style={{ width }}
            className="mx-auto block h-[720px] max-w-full bg-background transition-[width] duration-300 motion-reduce:transition-none"
          />
        </div>
      </div>

      <div role="tabpanel" id={ids.code} aria-labelledby={`${ids.code}-tab`} hidden={tab !== "code"} className="grid gap-4">
        <div className="grid gap-3 md:grid-cols-[17rem_minmax(0,1fr)]">
          <ul aria-label="Files" className="grid content-start gap-1">
            {files.map((f, i) => (
              <li key={f.path}>
                <button
                  type="button"
                  aria-pressed={file === i}
                  onClick={() => setFile(i)}
                  className={cn(
                    "w-full truncate rounded-md px-3 py-1.5 text-left font-mono text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    file === i ? "bg-primary font-semibold text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {f.path}
                </button>
              </li>
            ))}
          </ul>
          <div className="min-w-0">{files[file]?.code}</div>
        </div>
      </div>
    </div>
  )
}
