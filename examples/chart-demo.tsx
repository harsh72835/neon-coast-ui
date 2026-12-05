"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const data = [
  { month: "Jan", day: 186, night: 80 },
  { month: "Feb", day: 305, night: 200 },
  { month: "Mar", day: 237, night: 120 },
  { month: "Apr", day: 173, night: 190 },
  { month: "May", day: 209, night: 130 },
  { month: "Jun", day: 214, night: 240 },
]

const config = {
  day: { label: "Day", color: "var(--primary)" },
  night: { label: "Night", color: "var(--secondary)" },
} satisfies ChartConfig

export default function ChartDemo() {
  return (
    <ChartContainer config={config} className="h-64 w-full max-w-xl">
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="day" fill="var(--color-day)" radius={4} />
        <Bar dataKey="night" fill="var(--color-night)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
