"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / 1024 / 1024).toFixed(1)} MB`
}

/**
 * Drag-and-drop (or click to browse) file picker with a file list. It only collects files;
 * upload them yourself in `onFilesChange`. New component — not part of stock shadcn/ui.
 */
function FileDropzone({
  accept,
  multiple = true,
  maxSize,
  maxFiles,
  files: filesProp,
  onFilesChange,
  disabled = false,
  title = "Drop files here",
  hint,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** Same as the input's accept, e.g. "image/*,.pdf". */
  accept?: string
  multiple?: boolean
  /** Bytes. Bigger files are rejected with a message. */
  maxSize?: number
  maxFiles?: number
  files?: File[]
  onFilesChange?: (files: File[]) => void
  disabled?: boolean
  title?: React.ReactNode
  hint?: React.ReactNode
}) {
  const [inner, setInner] = React.useState<File[]>([])
  const files = filesProp ?? inner
  const [over, setOver] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const errorId = React.useId()

  const commit = (next: File[]) => {
    if (filesProp === undefined) setInner(next)
    onFilesChange?.(next)
  }
  const matches = (f: File) => {
    if (!accept) return true
    return accept.split(",").some((a) => {
      const t = a.trim().toLowerCase()
      if (t.startsWith(".")) return f.name.toLowerCase().endsWith(t)
      if (t.endsWith("/*")) return f.type.startsWith(t.slice(0, -1))
      return f.type === t
    })
  }
  const addFiles = (list: FileList | null) => {
    if (!list) return
    const msgs: string[] = []
    let next = multiple ? [...files] : []
    for (const f of Array.from(list)) {
      if (!matches(f)) msgs.push(`${f.name}: file type not allowed`)
      else if (maxSize && f.size > maxSize) msgs.push(`${f.name}: larger than ${formatBytes(maxSize)}`)
      else if (maxFiles && next.length >= maxFiles) msgs.push(`Only ${maxFiles} file${maxFiles > 1 ? "s" : ""} allowed`)
      else next = multiple ? [...next, f] : [f]
    }
    setError(msgs.length ? msgs.join(". ") : null)
    commit(next)
  }

  return (
    <div data-slot="file-dropzone" className={cn("grid gap-3", className)} {...props}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-describedby={error ? errorId : undefined}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          if (!disabled) setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          if (!disabled) addFiles(e.dataTransfer.files)
        }}
        data-dragging={over || undefined}
        className={cn(
          "group/drop relative grid cursor-pointer justify-items-center gap-3 rounded-xl border-2 border-dashed border-input bg-card/50 px-6 py-10 text-center outline-none transition-[border-color,background-color,box-shadow]",
          "hover:border-secondary focus-visible:border-secondary focus-visible:shadow-glow-secondary",
          over && "border-primary bg-primary/8 shadow-[0_0_0_1px_var(--primary),0_0_24px_color-mix(in_oklab,var(--primary)_40%,transparent)]",
          disabled && "pointer-events-none opacity-50"
        )}
      >
        <span aria-hidden className={cn("grid size-14 -rotate-6 place-items-center rounded-xl bg-sunset text-on-sunset shadow-[3px_3px_0_var(--foreground)] transition-transform group-hover/drop:rotate-0", over && "-translate-y-1 rotate-0")}>
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
          </svg>
        </span>
        <span className="font-display text-2xl uppercase leading-none tracking-[0.05em]">{over ? "Let go to add" : title}</span>
        <span className="text-sm text-muted-foreground">
          or <span className="font-semibold text-secondary underline-offset-4 group-hover/drop:underline">browse</span>
          {hint ? <> · {hint}</> : null}
        </span>
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          tabIndex={-1}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            addFiles(e.target.files)
            e.target.value = ""
          }}
        />
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {files.length > 0 && (
        <ul className="grid gap-2" aria-label="Selected files">
          {files.map((f, i) => (
            <li key={f.name + i} className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2">
              <span aria-hidden className="grid size-8 place-items-center rounded-md bg-muted font-mono text-[10px] font-bold uppercase text-secondary">
                {f.name.split(".").pop()?.slice(0, 4)}
              </span>
              <span className="grid min-w-0 flex-1">
                <span className="truncate text-sm font-medium">{f.name}</span>
                <span className="font-mono text-xs text-muted-foreground">{formatBytes(f.size)}</span>
              </span>
              <button
                type="button"
                onClick={() => commit(files.filter((_, j) => j !== i))}
                aria-label={`Remove ${f.name}`}
                className="grid size-8 place-items-center rounded-md text-muted-foreground outline-none hover:bg-destructive/15 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileDropzone, formatBytes }
