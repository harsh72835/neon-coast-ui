"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { NotificationCenter } from "@/components/ui/notification-center"
import { Progress } from "@/components/ui/progress"
import { StatCard } from "@/components/ui/stat-card"
import { Timeline, TimelineDescription, TimelineItem, TimelineTime, TimelineTitle } from "@/components/ui/timeline"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/**
 * Block: a top-nav operations dashboard — KPI tiles, jobs by district (stacked bars), live jobs,
 * crew availability and an activity feed. No sidebar, so it suits smaller apps.
 * Neon Coast block — swap the sample data for your own.
 */

type Range = "7d" | "30d" | "90d"

const links = ["Overview", "Jobs", "Crew", "Garage", "Reports"]

const districts: Record<Range, { district: string; done: number; open: number }[]> = {
  "7d": [
    { district: "Seawall", done: 6, open: 2 },
    { district: "Palm Qtr", done: 4, open: 3 },
    { district: "Saltmarsh", done: 3, open: 1 },
    { district: "Coral Reach", done: 5, open: 2 },
    { district: "Harbour", done: 7, open: 1 },
  ],
  "30d": [
    { district: "Seawall", done: 24, open: 5 },
    { district: "Palm Qtr", done: 18, open: 6 },
    { district: "Saltmarsh", done: 11, open: 4 },
    { district: "Coral Reach", done: 20, open: 3 },
    { district: "Harbour", done: 27, open: 2 },
  ],
  "90d": [
    { district: "Seawall", done: 71, open: 5 },
    { district: "Palm Qtr", done: 58, open: 6 },
    { district: "Saltmarsh", done: 36, open: 4 },
    { district: "Coral Reach", done: 63, open: 3 },
    { district: "Harbour", done: 80, open: 2 },
  ],
}

const kpis: Record<Range, { label: string; value: string; delta: number; trend: number[]; invert?: boolean; tone?: "primary" | "secondary" | "accent" }[]> = {
  "7d": [
    { label: "Jobs closed", value: "25", delta: 8.7, trend: [2, 4, 3, 5, 3, 4, 4] },
    { label: "Take", value: "$41,200", delta: 12.1, trend: [4, 6, 5, 7, 6, 8, 9], tone: "secondary" },
    { label: "Avg. response", value: "6m 40s", delta: -14.2, invert: true, trend: [9, 8, 8, 7, 7, 6, 6], tone: "accent" },
  ],
  "30d": [
    { label: "Jobs closed", value: "100", delta: 5.3, trend: [18, 22, 21, 24, 25, 23, 26] },
    { label: "Take", value: "$162,800", delta: 9.4, trend: [30, 34, 33, 38, 41, 40, 44], tone: "secondary" },
    { label: "Avg. response", value: "7m 05s", delta: -6.1, invert: true, trend: [9, 9, 8, 8, 7, 7, 7], tone: "accent" },
  ],
  "90d": [
    { label: "Jobs closed", value: "308", delta: 14.9, trend: [80, 86, 92, 98, 101, 104, 108] },
    { label: "Take", value: "$471,500", delta: 18.2, trend: [120, 132, 140, 151, 158, 163, 171], tone: "secondary" },
    { label: "Avg. response", value: "7m 48s", delta: 2.4, invert: true, trend: [7, 7, 8, 8, 8, 8, 8], tone: "accent" },
  ],
}

const chartConfig = {
  done: { label: "Closed", color: "var(--secondary)" },
  open: { label: "Open", color: "var(--primary)" },
} satisfies ChartConfig

const liveJobs = [
  { name: "Marina Lights", where: "Harbour · Rosa + 2", progress: 72, status: "On track" as const },
  { name: "Palm Quarter drop", where: "Palm Qtr · Theo + 1", progress: 38, status: "At risk" as const },
  { name: "Night ferry", where: "Coral Reach · Mina + 3", progress: 15, status: "Starting" as const },
]

const crew = [
  { name: "Rosa Delgado", role: "Lead", initials: "RD", load: 80 },
  { name: "Theo Banks", role: "Driver", initials: "TB", load: 55 },
  { name: "Mina Cho", role: "Tech", initials: "MC", load: 35 },
  { name: "Sam Ortiz", role: "Lookout", initials: "SO", load: 10 },
]

const activity = [
  { time: "21:42", iso: "2026-12-07T21:42", title: "Marina Lights hit 70%", body: "Boathouse cleared ahead of schedule.", status: "current" as const },
  { time: "20:15", iso: "2026-12-07T20:15", title: "Payout sent", body: "$12,500 split across 4 crew.", status: "done" as const },
  { time: "18:30", iso: "2026-12-07T18:30", title: "Palm Quarter drop flagged", body: "Route closed on Seawall Road — reroute suggested.", status: "done" as const },
  { time: "23:00", iso: "2026-12-07T23:00", title: "Night ferry departs", body: "Mina’s crew boards at Coral Reach.", status: "upcoming" as const },
]

const statusVariant = { "On track": "secondary", "At risk": "destructive", Starting: "outline" } as const

export function Dashboard02() {
  const [range, setRange] = React.useState<Range>("30d")
  const [notes, setNotes] = React.useState<React.ComponentProps<typeof NotificationCenter>["items"]>([
    { id: "1", title: "Palm Quarter drop is at risk", description: "Seawall Road closed.", time: "4m ago", tone: "warning" },
    { id: "2", title: "Payout sent", description: "$12,500 to 4 crew.", time: "1h ago", tone: "success" },
    { id: "3", title: "Sam joined the crew", time: "3h ago", read: true },
  ])

  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
          <a href="#" className="flex items-center gap-2 rounded-md font-display text-2xl uppercase tracking-[0.06em] outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span aria-hidden className="grid size-8 place-items-center rounded-md bg-primary text-lg text-primary-foreground">NC</span>
            <span className="hidden sm:inline">Night Crew</span>
          </a>
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map((l, i) => (
                <li key={l}>
                  <a
                    href="#"
                    aria-current={i === 0 ? "page" : undefined}
                    className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <NotificationCenter items={notes} onMarkAllRead={() => setNotes((n) => n.map((x) => ({ ...x, read: true })))} />
            <Avatar ring>
              <AvatarFallback>RD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary">Tonight · 7 Dec</p>
            <h1 className="font-display text-5xl uppercase leading-none tracking-[0.02em]">Operations</h1>
          </div>
          <div className="flex items-center gap-2">
            <ToggleGroup type="single" variant="outline" value={range} onValueChange={(v) => v && setRange(v as Range)} aria-label="Date range">
              <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
              <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
              <ToggleGroupItem value="90d">90 days</ToggleGroupItem>
            </ToggleGroup>
            <Button variant="sunset">New job</Button>
          </div>
        </div>

        <section aria-label="Key numbers" className="grid gap-4 sm:grid-cols-3">
          {kpis[range].map((k) => (
            <StatCard key={k.label} label={k.label} value={k.value} delta={k.delta} invertDelta={k.invert} trend={k.trend} tone={k.tone} />
          ))}
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <Card>
            <CardHeader>
              <CardTitle>Jobs by district</CardTitle>
              <CardDescription>Closed and still open, last {range === "7d" ? "7" : range === "30d" ? "30" : "90"} days.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full">
                <BarChart data={districts[range]} margin={{ left: -16, right: 8 }} accessibilityLayer>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="district" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
                  <ChartTooltip cursor={{ fill: "var(--muted)" }} content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="done" stackId="a" fill="var(--color-done)" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="open" stackId="a" fill="var(--color-open)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Live jobs</CardTitle>
              <CardDescription>{liveJobs.length} running right now.</CardDescription>
            </CardHeader>
            <CardContent>
              <ItemGroup className="gap-3">
                {liveJobs.map((j) => (
                  <Item key={j.name} variant={j.status === "On track" ? "neon" : "outline"} size="sm" className="flex-wrap">
                    <ItemContent>
                      <ItemTitle>{j.name}</ItemTitle>
                      <ItemDescription>{j.where}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Badge variant={statusVariant[j.status]}>{j.status}</Badge>
                    </ItemActions>
                    <Progress value={j.progress} className="basis-full" aria-label={`${j.name} progress`} />
                  </Item>
                ))}
              </ItemGroup>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Crew availability</CardTitle>
              <CardDescription>How booked each person is tonight.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-4">
                {crew.map((c) => (
                  <li key={c.name} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{c.initials}</AvatarFallback>
                    </Avatar>
                    <div className="grid gap-1.5">
                      <p className="flex items-baseline justify-between gap-2 text-sm">
                        <span className="truncate font-medium">{c.name}</span>
                        <span className="text-xs text-muted-foreground">{c.role}</span>
                      </p>
                      <Progress value={c.load} tone={c.load >= 75 ? "default" : "health"} segmented aria-label={`${c.name} booked`} />
                    </div>
                    <span className="w-10 text-right font-mono text-sm tabular-nums">{c.load}%</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Activity</CardTitle>
              <CardDescription>Latest first; the last item is scheduled.</CardDescription>
            </CardHeader>
            <CardContent>
              <Timeline>
                {activity.map((a) => (
                  <TimelineItem key={a.title} status={a.status}>
                    <TimelineTime dateTime={a.iso}>{a.time}</TimelineTime>
                    <TimelineTitle>{a.title}</TimelineTitle>
                    <TimelineDescription>{a.body}</TimelineDescription>
                  </TimelineItem>
                ))}
              </Timeline>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
