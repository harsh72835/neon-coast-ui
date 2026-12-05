"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * A text field that turns entries into removable chips. Enter or comma adds, Backspace on an
 * empty field removes the last one, pasted lists are split. New component — not part of stock shadcn/ui.
 */
function TagInput({
  value: valueProp,
  defaultValue = [],
  onValueChange,
  placeholder = "Add a tag…",
  maxTags,
  validate,
  disabled = false,
  id,
  className,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (tags: string[]) => void
  placeholder?: string
  maxTags?: number
  /** Return false to reject a tag (e.g. not an email). */
  validate?: (tag: string) => boolean
  disabled?: boolean
  "aria-invalid"?: boolean
}) {
  const [inner, setInner] = React.useState<string[]>(defaultValue)
  const tags = valueProp ?? inner
  const [draft, setDraft] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)
  const full = maxTags !== undefined && tags.length >= maxTags

  const commit = (next: string[]) => {
    if (valueProp === undefined) setInner(next)
    onValueChange?.(next)
  }
  const add = (raw: string) => {
    const parts = raw.split(/[,\n]/).map((s) => s.trim()).filter(Boolean)
    if (!parts.length) return
    const next = [...tags]
    for (const p of parts) {
      if (maxTags !== undefined && next.length >= maxTags) break
      if (next.some((t) => t.toLowerCase() === p.toLowerCase())) continue
      if (validate && !validate(p)) continue
      next.push(p)
    }
    if (next.length !== tags.length) commit(next)
    setDraft("")
  }
  const remove = (i: number) => {
    commit(tags.filter((_, j) => j !== i))
    inputRef.current?.focus()
  }

  return (
    <div
      data-slot="tag-input"
      aria-disabled={disabled || undefined}
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "flex min-h-11 w-full cursor-text flex-wrap items-center gap-1.5 rounded-lg border-2 border-input bg-transparent px-2 py-1.5 text-sm transition-[border-color,box-shadow]",
        "focus-within:border-secondary focus-within:shadow-glow-secondary",
        ariaInvalid && "border-destructive focus-within:border-destructive focus-within:shadow-none",
        disabled && "pointer-events-none opacity-50",
        className
      )}
      {...props}
    >
      <ul className="contents" aria-label="Tags">
        {tags.map((t, i) => (
          <li key={t + i} className="inline-flex items-center gap-1 rounded-md border border-primary/60 bg-primary/12 py-0.5 pl-2 pr-0.5 font-mono text-xs text-foreground">
            {t}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                remove(i)
              }}
              aria-label={`Remove ${t}`}
              className="grid size-5 place-items-center rounded text-muted-foreground outline-none hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="size-3" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <input
        ref={inputRef}
        id={id}
        value={draft}
        disabled={disabled || full}
        aria-label={ariaLabel}
        aria-invalid={ariaInvalid}
        placeholder={full ? `Max ${maxTags}` : tags.length ? "" : placeholder}
        onChange={(e) => {
          const v = e.target.value
          if (v.includes(",")) add(v)
          else setDraft(v)
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()
            add(draft)
          } else if (e.key === "Backspace" && !draft && tags.length) {
            remove(tags.length - 1)
          }
        }}
        onPaste={(e) => {
          const text = e.clipboardData.getData("text")
          if (/[,\n]/.test(text)) {
            e.preventDefault()
            add(draft + text)
          }
        }}
        onBlur={() => draft && add(draft)}
        className="min-w-24 flex-1 bg-transparent px-1 py-1 outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
      />
    </div>
  )
}

export { TagInput }
