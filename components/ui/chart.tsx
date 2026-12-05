"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/lib/utils"

const THEMES = { light: "", dark: ".dark" } as const

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & ({ color?: string; theme?: never } | { color?: never; theme: Record<keyof typeof THEMES, string> })
}

type ChartContextProps = { config: ChartConfig }
const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const ctx = React.useContext(ChartContext)
  if (!ctx) throw new Error("useChart must be used within a <ChartContainer />")
  return ctx
}

/**
 * Wraps a Recharts chart. Each key in `config` becomes a CSS variable `--color-<key>`;
 * use `fill="var(--color-<key>)"` on Bars/Areas. Defaults: axis text in the mono face,
 * dashed grid lines in --border, cursor in --muted.
 */
function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"]
}) {
  const uid = React.useId()
  const chartId = `chart-${id || uid.replace(/:/g, "")}`
  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "flex aspect-video justify-center text-xs",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-axis-tick_text]:font-mono",
          "[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border [&_.recharts-curve.recharts-tooltip-cursor]:stroke-input",
          "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-dot[stroke='#fff']]:stroke-transparent",
          "[&_.recharts-layer]:outline-none [&_.recharts-surface]:outline-none",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
  const entries = Object.entries(config).filter(([, c]) => c.theme || c.color)
  if (!entries.length) return null
  const css = Object.entries(THEMES)
    .map(([theme, prefix]) => {
      const vars = entries
        .map(([key, c]) => {
          const color = c.theme?.[theme as keyof typeof c.theme] || c.color
          return color ? `  --color-${key}: ${color};` : null
        })
        .filter(Boolean)
        .join("\n")
      return `${prefix} [data-chart=${id}] {\n${vars}\n}`
    })
    .join("\n")
  return <style dangerouslySetInnerHTML={{ __html: css }} />
}

const ChartTooltip = RechartsPrimitive.Tooltip

type TooltipItem = { dataKey?: string | number; name?: string | number; value?: number | string; color?: string; payload?: Record<string, unknown> }

/** Tooltip card: sunset border, display-face label, mono values. */
function ChartTooltipContent({
  active,
  payload,
  label,
  className,
  hideLabel = false,
  formatter,
}: {
  active?: boolean
  payload?: TooltipItem[]
  label?: React.ReactNode
  className?: string
  hideLabel?: boolean
  formatter?: (value: number | string, name: string) => React.ReactNode
}) {
  const { config } = useChart()
  if (!active || !payload?.length) return null
  return (
    <div className={cn("grid min-w-32 gap-1.5 rounded-lg border-sunset px-3 py-2 text-xs shadow-[0_12px_32px_-12px_var(--sunset-violet)]", className)}>
      {!hideLabel && label != null && (
        <div className="font-display text-base uppercase leading-none tracking-[0.05em] text-foreground">{label}</div>
      )}
      {payload.map((item) => {
        const key = String(item.dataKey ?? item.name ?? "value")
        const conf = config[key]
        return (
          <div key={key} className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-sm" style={{ background: item.color || `var(--color-${key})` }} />
            <span className="text-muted-foreground">{conf?.label ?? item.name}</span>
            <span className="ml-auto font-mono font-bold text-foreground">
              {formatter ? formatter(item.value ?? "", key) : typeof item.value === "number" ? item.value.toLocaleString() : item.value}
            </span>
          </div>
        )
      })}
    </div>
  )
}

const ChartLegend = RechartsPrimitive.Legend

function ChartLegendContent({ payload, className }: { payload?: { dataKey?: string | number; value?: string; color?: string }[]; className?: string }) {
  const { config } = useChart()
  if (!payload?.length) return null
  return (
    <div className={cn("flex items-center justify-center gap-4 pt-3", className)}>
      {payload.map((item) => {
        const key = String(item.dataKey ?? item.value ?? "")
        const conf = config[key]
        return (
          <div key={key} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm" style={{ background: item.color || `var(--color-${key})` }} />
            <span className="font-display text-sm uppercase tracking-[0.06em] text-muted-foreground">{conf?.label ?? item.value}</span>
          </div>
        )
      })}
    </div>
  )
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle }
