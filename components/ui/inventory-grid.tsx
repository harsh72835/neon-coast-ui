"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type InventoryItem = {
  id: string
  name: string
  icon?: React.ReactNode
  quantity?: number
  rarity?: "common" | "rare" | "epic" | "legendary"
  equipped?: boolean
  description?: React.ReactNode
}

const RARITY = {
  common: "border-input",
  rare: "border-armor shadow-[inset_0_-3px_0_var(--armor)]",
  epic: "border-sunset-violet shadow-[inset_0_-3px_0_var(--sunset-violet)]",
  legendary: "border-accent shadow-[inset_0_-3px_0_var(--accent)]",
} as const

/**
 * A slot grid for inventories, loadouts and collections. Arrow keys move between slots;
 * Enter or click selects. Empty slots fill the grid up to `slots`.
 * New component — not part of stock shadcn/ui.
 */
function InventoryGrid({
  items,
  slots,
  columns = 5,
  value: valueProp,
  defaultValue,
  onValueChange,
  label = "Inventory",
  showDetails = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  items: InventoryItem[]
  /** Total slots including empty ones. Defaults to a full last row. */
  slots?: number
  columns?: number
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (id: string | null) => void
  label?: string
  /** Show the selected item's name and description under the grid. */
  showDetails?: boolean
}) {
  const total = Math.max(items.length, slots ?? Math.ceil(items.length / columns) * columns)
  const [inner, setInner] = React.useState<string | null>(defaultValue ?? null)
  const value = valueProp !== undefined ? valueProp : inner
  const [focus, setFocus] = React.useState(0)
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])
  const selected = items.find((i) => i.id === value)

  const select = (id: string | null) => {
    if (valueProp === undefined) setInner(id)
    onValueChange?.(id)
  }
  const move = (i: number, e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }
    if (!(e.key in map)) return
    e.preventDefault()
    const next = Math.max(0, Math.min(total - 1, i + map[e.key]))
    setFocus(next)
    refs.current[next]?.focus()
  }

  return (
    <div data-slot="inventory-grid" className={cn("grid gap-3", className)} {...props}>
      <div role="grid" aria-label={label} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {Array.from({ length: total }, (_, i) => {
          const it = items[i]
          const sel = it && it.id === value
          return (
            <button
              key={it?.id ?? `empty-${i}`}
              ref={(el) => {
                refs.current[i] = el
              }}
              type="button"
              role="gridcell"
              aria-selected={!!sel}
              aria-label={it ? `${it.name}${it.quantity && it.quantity > 1 ? `, ${it.quantity}` : ""}${it.equipped ? ", equipped" : ""}` : "Empty slot"}
              disabled={!it}
              tabIndex={i === focus ? 0 : -1}
              onFocus={() => setFocus(i)}
              onKeyDown={(e) => move(i, e)}
              onClick={() => it && select(sel ? null : it.id)}
              className={cn(
                "relative grid aspect-square place-items-center rounded-lg border-2 bg-card text-foreground outline-none transition-[border-color,box-shadow,transform] focus-visible:ring-2 focus-visible:ring-ring disabled:border-dashed disabled:border-border disabled:bg-transparent [&_svg]:size-[45%]",
                it && RARITY[it.rarity ?? "common"],
                it && "hover:-translate-y-0.5 hover:border-secondary",
                sel && "border-primary shadow-[0_0_0_1px_var(--primary),0_0_16px_color-mix(in_oklab,var(--primary)_50%,transparent)]"
              )}
            >
              {it?.icon ?? (it ? <span className="font-display text-xl">{it.name.slice(0, 2)}</span> : null)}
              {it?.quantity !== undefined && it.quantity > 1 && (
                <span className="absolute bottom-1 right-1.5 font-mono text-[11px] font-bold leading-none text-foreground [text-shadow:0_1px_2px_var(--background)]">×{it.quantity}</span>
              )}
              {it?.equipped && <span className="absolute left-1 top-1 rounded-sm bg-secondary px-1 font-display text-[10px] leading-4 tracking-[0.08em] text-[#04201d]">E</span>}
            </button>
          )
        })}
      </div>
      {showDetails && (
        <div aria-live="polite" className="min-h-14 rounded-lg border border-border bg-muted/50 px-3 py-2">
          {selected ? (
            <>
              <p className="font-display text-lg uppercase leading-tight tracking-[0.05em]">
                {selected.name}
                {selected.rarity && selected.rarity !== "common" && <span className="ml-2 font-mono text-[10px] uppercase text-muted-foreground">{selected.rarity}</span>}
              </p>
              {selected.description && <p className="text-sm text-muted-foreground">{selected.description}</p>}
            </>
          ) : (
            <p className="py-2 text-sm text-muted-foreground">Select an item to see details.</p>
          )}
        </div>
      )}
    </div>
  )
}

export { InventoryGrid }
export type { InventoryItem }
