import { highlight } from "@/lib/highlight"
import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/docs/copy-button"

const LABELS = { tsx: "TSX", bash: "Terminal", css: "CSS", json: "JSON" } as const

/** Server component: highlights at build time, ships static HTML plus a copy button. */
export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  className,
}: {
  code: string
  lang?: "tsx" | "bash" | "css" | "json"
  title?: string
  className?: string
}) {
  const html = await highlight(code, lang)
  const label = title ?? LABELS[lang]
  return (
    <figure
      data-lang={lang}
      className={cn(
        "code-block relative overflow-hidden rounded-xl border border-border bg-[#0b0614] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)]",
        className
      )}
    >
      <div aria-hidden className="h-0.5 bg-sunset opacity-80" />
      <figcaption className="flex items-center gap-2.5 border-b border-white/[0.07] bg-white/[0.025] py-1.5 pl-4 pr-1.5">
        {lang === "bash" ? (
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-secondary" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 7l5 5-5 5M12 17h7" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />
          </svg>
        )}
        <span className="min-w-0 truncate font-mono text-xs tracking-wide text-[#c9bde0]">{label}</span>
        <CopyButton value={code} className="ml-auto" />
      </figcaption>
      <div className="code-body max-h-[32rem] overflow-auto" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  )
}
