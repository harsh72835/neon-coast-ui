"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Input } from "@/components/ui/input"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { StatCard } from "@/components/ui/stat-card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

/**
 * Block: an app shell with a collapsible sidebar, KPI tiles, an earnings chart and a jobs table.
 * Neon Coast block — swap the sample data for your own.
 */

const ICONS = {
  overview: "M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z",
  jobs: "M4 7h16v12H4zM9 7V5h6v2",
  crew: "M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8",
  garage: "M3 21V9l9-6 9 6v12M7 21v-7h10v7",
  payouts: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1",
  help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
  plus: "M12 5v14M5 12h14",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3",
} as const

function Icon({ name, className }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d={ICONS[name]} />
    </svg>
  )
}

const nav = [
  { label: "Overview", icon: "overview", active: true },
  { label: "Jobs", icon: "jobs", badge: "3" },
  { label: "Crew", icon: "crew" },
  { label: "Garage", icon: "garage" },
  { label: "Payouts", icon: "payouts" },
] as const

const earnings = [
  { week: "W1", take: 18400, costs: 6200 },
  { week: "W2", take: 22100, costs: 7100 },
  { week: "W3", take: 19800, costs: 6900 },
  { week: "W4", take: 27600, costs: 8300 },
  { week: "W5", take: 25200, costs: 7600 },
  { week: "W6", take: 31900, costs: 9100 },
  { week: "W7", take: 29400, costs: 8800 },
  { week: "W8", take: 36800, costs: 9900 },
  { week: "W9", take: 34100, costs: 9400 },
  { week: "W10", take: 41200, costs: 10800 },
  { week: "W11", take: 39500, costs: 10200 },
  { week: "W12", take: 46300, costs: 11600 },
]

const chartConfig = {
  take: { label: "Take", color: "var(--primary)" },
  costs: { label: "Costs", color: "var(--secondary)" },
} satisfies ChartConfig

const jobs = [
  { id: "JOB-1042", name: "Harbour lights", lead: "Vee Morales", status: "Active", payout: 12500 },
  { id: "JOB-1041", name: "Palm row pickup", lead: "Dex Tran", status: "Planning", payout: 8200 },
  { id: "JOB-1039", name: "Causeway run", lead: "Ari Okafor", status: "Done", payout: 15900 },
  { id: "JOB-1038", name: "Marina night shift", lead: "Vee Morales", status: "Done", payout: 6400 },
  { id: "JOB-1035", name: "Overpass relay", lead: "Kit Lindqvist", status: "Failed", payout: 0 },
] as const

const statusVariant = { Active: "default", Planning: "neon", Done: "secondary", Failed: "destructive" } as const

const money = (n: number) => `$${n.toLocaleString("en-US")}`

export function Dashboard01() {
  const [range, setRange] = React.useState("12w")
  const data = range === "4w" ? earnings.slice(-4) : earnings

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" className="text-foreground">
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-md bg-primary font-display text-lg text-primary-foreground">NC</span>
                <span className="grid leading-tight">
                  <span className="font-display text-lg uppercase tracking-[0.06em]">Night Crew</span>
                  <span className="text-xs text-muted-foreground">Ops console</span>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Main</SidebarGroupLabel>
            <SidebarMenu>
              {nav.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton isActive={"active" in item && item.active} tooltip={item.label}>
                    <Icon name={item.icon} />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {"badge" in item && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>More</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <Icon name="settings" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Help">
                  <Icon name="help" />
                  <span>Help</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" className="text-foreground">
                <Avatar className="size-8">
                  <AvatarFallback>VM</AvatarFallback>
                </Avatar>
                <span className="grid leading-tight">
                  <span className="text-sm font-semibold">Vee Morales</span>
                  <span className="text-xs text-muted-foreground">vee@nightcrew.example</span>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur sm:px-6">
          <SidebarTrigger />
          <h1 className="font-display text-3xl uppercase leading-none tracking-[0.04em]">Overview</h1>
          <div className="relative ml-auto hidden w-64 sm:block">
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" placeholder="Search jobs…" aria-label="Search jobs" className="pl-9" />
          </div>
          <Button size="sm" className="ml-auto sm:ml-0">
            <Icon name="plus" />
            New job
          </Button>
        </header>

        <div className="grid gap-6 p-4 sm:p-6">
          <section aria-label="Key figures" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Take this week" value={money(46300)} delta={17} trend={earnings.map((e) => e.take)} />
            <StatCard label="Active jobs" value="7" delta={8} tone="secondary" trend={[3, 4, 4, 5, 6, 5, 7]} />
            <StatCard label="Crew online" value="23" delta={-4} tone="accent" trend={[26, 25, 27, 24, 25, 24, 23]} />
            <StatCard label="Heat level" value="2★" delta={-50} invertDelta tone="health" trend={[4, 4, 3, 3, 3, 2, 2]} />
          </section>

          <Card>
            <CardHeader className="flex flex-wrap items-start justify-between gap-4 px-6">
              <div className="grid gap-1.5">
                <CardTitle>Earnings</CardTitle>
                <CardDescription>Weekly take against running costs.</CardDescription>
              </div>
              <Tabs value={range} onValueChange={setRange}>
                <TabsList>
                  <TabsTrigger value="4w">4 weeks</TabsTrigger>
                  <TabsTrigger value="12w">12 weeks</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className="px-2 sm:px-6">
              <ChartContainer config={chartConfig} className="aspect-auto h-72 w-full">
                <AreaChart data={data} margin={{ left: 4, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="fill-take" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-take)" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="var(--color-take)" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="fill-costs" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-costs)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--color-costs)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray="4 4" />
                  <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} width={44} tickFormatter={(v: number) => `${v / 1000}k`} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area dataKey="costs" type="monotone" stroke="var(--color-costs)" strokeWidth={2} fill="url(#fill-costs)" />
                  <Area dataKey="take" type="monotone" stroke="var(--color-take)" strokeWidth={2} fill="url(#fill-take)" />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="px-6">
              <CardTitle>Recent jobs</CardTitle>
              <CardDescription>The last five jobs across every crew.</CardDescription>
            </CardHeader>
            <CardContent className="px-2 sm:px-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job</TableHead>
                    <TableHead className="hidden sm:table-cell">Lead</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Payout</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobs.map((j) => (
                    <TableRow key={j.id}>
                      <TableCell>
                        <span className="grid">
                          <span className="font-medium">{j.name}</span>
                          <span className="font-mono text-xs text-muted-foreground">{j.id}</span>
                        </span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">{j.lead}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[j.status]}>{j.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums">{j.payout ? money(j.payout) : "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
