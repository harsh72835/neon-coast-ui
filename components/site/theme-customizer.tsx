"use client"

import * as React from "react"
import { toast } from "sonner"

import { AchievementToast } from "@/components/ui/achievement-toast"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { HeatMeter } from "@/components/ui/heat-meter"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Speedometer } from "@/components/ui/speedometer"
import { StatCard } from "@/components/ui/stat-card"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Vitals } from "@/components/ui/vitals"
import {
  contrastReport,
  decodeSeeds,
  encodeSeeds,
  generateTheme,
  presets,
  toCss,
  toStyle,
  type ThemeSeeds,
} from "@/lib/theme-gen"
import { cn } from "@/lib/utils"

type ColorKey = "primary" | "secondary" | "accent" | "gold" | "orange" | "pink" | "violet"

const BRAND: { key: ColorKey; label: string; hint: string }[] = [
  { key: "primary", label: "Primary", hint: "Main buttons, focus, active states" },
  { key: "secondary", label: "Secondary", hint: "Links, labels, neon outlines" },
  { key: "accent", label: "Accent", hint: "Highlights and warnings" },
]
const SUNSET: { key: ColorKey; label: string }[] = [
  { key: "gold", label: "Gold" },
  { key: "orange", label: "Orange" },
  { key: "pink", label: "Pink" },
  { key: "violet", label: "Violet" },
]
const RADII = [0, 0.25, 0.375, 0.5, 0.75, 1]
const HUE_TRACK = "linear-gradient(90deg,#f33,#fa3,#ee3,#3e5,#3dd,#38f,#a4f,#f3c,#f33)"

function ColorField({ label, hint, value, onChange }: { label: string; hint?: string; value: string; onChange: (v: string) => void }) {
  const id = React.useId()
  const [draft, setDraft] = React.useState(value)
  React.useEffect(() => setDraft(value), [value])
  return (
    <div className="flex items-center gap-3">
      <label className="relative size-10 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 border-input shadow-[inset_0_0_0_2px_var(--card)]" style={{ background: value }}>
        <span className="sr-only">{label} colour picker</span>
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
      </label>
      <div className="grid min-w-0 flex-1 gap-0.5">
        <Label htmlFor={id} className="text-sm">{label}</Label>
        {hint && <span className="truncate text-xs text-muted-foreground">{hint}</span>}
      </div>
      <Input
        id={id}
        value={draft}
        spellCheck={false}
        onChange={(e) => {
          const v = e.target.value.trim()
          setDraft(v)
          const hex = v.startsWith("#") ? v : `#${v}`
          if (/^#[0-9a-f]{6}$/i.test(hex)) onChange(hex.toLowerCase())
        }}
        onBlur={() => setDraft(value)}
        className="h-9 w-24 font-mono text-xs uppercase"
        aria-label={`${label} hex value`}
      />
    </div>
  )
}

function HueField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between text-sm">
        <Label>{label}</Label>
        <span className="font-mono text-xs text-muted-foreground">{value}°</span>
      </div>
      <div aria-hidden className="h-1.5 rounded-full" style={{ background: HUE_TRACK }} />
      <Slider value={[value]} min={0} max={360} step={1} onValueChange={([v]) => onChange(v)} aria-label={label} />
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3">
      <h2 className="font-display text-lg uppercase tracking-[0.1em] text-secondary">{title}</h2>
      {children}
    </section>
  )
}

export function ThemeCustomizer() {
  const [seeds, setSeeds] = React.useState<ThemeSeeds>(presets[0].seeds)
  const [presetId, setPresetId] = React.useState<string | null>(presets[0].id)
  const [mode, setMode] = React.useState<"night" | "day">("night")
  const [ready, setReady] = React.useState(false)

  // Load a shared theme from the URL (#t=…), then keep the URL in sync.
  React.useEffect(() => {
    const m = window.location.hash.match(/t=([^&]+)/)
    const s = m ? decodeSeeds(decodeURIComponent(m[1])) : null
    if (s) {
      setSeeds(s)
      setPresetId(presets.find((p) => encodeSeeds(p.seeds) === encodeSeeds(s))?.id ?? null)
    }
    setReady(true)
  }, [])
  React.useEffect(() => {
    if (!ready) return
    const id = setTimeout(() => window.history.replaceState(null, "", `#t=${encodeSeeds(seeds)}`), 250)
    return () => clearTimeout(id)
  }, [seeds, ready])

  const theme = React.useMemo(() => generateTheme(seeds), [seeds])
  const report = React.useMemo(() => contrastReport(seeds), [seeds])
  const name = presets.find((p) => p.id === presetId)?.name ?? "Custom"
  const css = React.useMemo(() => toCss(seeds, name), [seeds, name])
  const style = toStyle(mode === "night" ? theme.night : theme.day, seeds.radius) as React.CSSProperties
  const worst = Math.min(...report[mode].map((r) => r.ratio))

  const set = <K extends keyof ThemeSeeds>(k: K, v: ThemeSeeds[K]) => {
    setSeeds((s) => ({ ...s, [k]: v }))
    setPresetId(null)
  }
  const copy = async (text: string, what: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success(`${what} copied`)
    } catch {
      toast.error("Couldn’t copy — select the text and copy it yourself.")
    }
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[360px_1fr]">
      {/* Controls */}
      <aside className="grid gap-7 rounded-xl border-2 border-input bg-card p-5 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto">
        <Section title="Presets">
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSeeds(p.seeds)
                  setPresetId(p.id)
                }}
                aria-pressed={presetId === p.id}
                className={cn(
                  "flex items-center gap-2 rounded-md border-2 py-1 pl-1 pr-2.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  presetId === p.id ? "border-primary bg-primary/10 text-foreground" : "border-input text-muted-foreground hover:border-secondary hover:text-foreground"
                )}
              >
                <span aria-hidden className="flex h-6 w-9 overflow-hidden rounded-sm">
                  {[p.seeds.primary, p.seeds.secondary, p.seeds.gold].map((c) => (
                    <span key={c} className="flex-1" style={{ background: c }} />
                  ))}
                </span>
                {p.name}
              </button>
            ))}
          </div>
        </Section>

        <Section title="Brand">
          <div className="grid gap-3">
            {BRAND.map((b) => (
              <ColorField key={b.key} label={b.label} hint={b.hint} value={seeds[b.key]} onChange={(v) => set(b.key, v)} />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Pick colours for Night. Day versions are darkened automatically until text passes AA contrast.</p>
        </Section>

        <Section title="Sunset">
          <div
            aria-hidden
            className="h-8 rounded-md"
            style={{ background: `linear-gradient(90deg, ${seeds.gold}, ${seeds.orange}, ${seeds.pink})` }}
          />
          <div className="grid gap-3">
            {SUNSET.map((b) => (
              <ColorField key={b.key} label={b.label} value={seeds[b.key]} onChange={(v) => set(b.key, v)} />
            ))}
          </div>
        </Section>

        <Section title="Surfaces">
          <HueField label="Night sky tint" value={seeds.nightHue} onChange={(v) => set("nightHue", v)} />
          <HueField label="Day paper tint" value={seeds.dayHue} onChange={(v) => set("dayHue", v)} />
          <div className="grid gap-2">
            <Label>Corner radius</Label>
            <ToggleGroup
              type="single"
              value={String(seeds.radius)}
              onValueChange={(v) => v && set("radius", Number(v))}
              className="w-full"
              aria-label="Corner radius"
            >
              {RADII.map((r) => (
                <ToggleGroupItem key={r} value={String(r)} className="flex-1 font-mono text-xs" aria-label={`${r} rem`}>
                  {r}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </Section>

        <Section title="Contrast">
          <ul className="grid gap-1.5 text-sm">
            {report[mode].map((r) => (
              <li key={r.label} className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">{r.label}</span>
                <span className={cn("rounded px-1.5 font-mono text-xs font-bold", r.ratio >= 4.5 ? "bg-health/15 text-health" : r.ratio >= 3 ? "bg-accent/15 text-accent" : "bg-destructive/15 text-destructive")}>
                  {r.ratio.toFixed(1)}:1
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            Showing {mode === "night" ? "Night" : "Day"}. {worst >= 4.5 ? "Every pair passes WCAG AA (4.5:1)." : "Some pairs are below 4.5:1 — fine for large text and icons, not for body text."}
          </p>
        </Section>

        <div className="grid gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="sunset" size="lg">Copy theme CSS</Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Your theme</DialogTitle>
                <DialogDescription>Replace the <code className="font-mono">:root</code> and <code className="font-mono">.dark</code> blocks in <code className="font-mono">app/globals.css</code> (installed with the neon-coast theme item).</DialogDescription>
              </DialogHeader>
              <pre className="max-h-[55vh] overflow-auto rounded-lg border border-border bg-[#0b0614] p-4 font-mono text-xs leading-6 text-[#f1e8ff]">{css}</pre>
              <Button onClick={() => copy(css, "Theme CSS")}>Copy CSS</Button>
            </DialogContent>
          </Dialog>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={() => copy(window.location.href, "Link")}>Copy link</Button>
            <Button
              variant="ghost"
              onClick={() => {
                setSeeds(presets[0].seeds)
                setPresetId(presets[0].id)
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </aside>

      {/* Live preview */}
      <section aria-label="Preview" className="grid gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-2xl uppercase tracking-[0.06em]">
            Preview <span className="text-muted-foreground">· {name}</span>
          </p>
          <ToggleGroup type="single" value={mode} onValueChange={(v) => v && setMode(v as "night" | "day")} aria-label="Preview mode">
            <ToggleGroupItem value="night">Night</ToggleGroupItem>
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div style={style} className={cn("rounded-xl border-2 border-input bg-background p-4 text-foreground transition-colors sm:p-6", mode === "night" && "dark")}>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Card className="md:col-span-2 xl:col-span-1">
              <CardHeader>
                <CardTitle>Join the crew</CardTitle>
                <CardDescription>Create an account to save your rides.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="tc-email">Email</Label>
                  <Input id="tc-email" placeholder="rosa@palmline.app" />
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="tc-terms" defaultChecked />
                  <Label htmlFor="tc-terms">Send me job alerts</Label>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="tc-night">Night mode</Label>
                  <Switch id="tc-night" defaultChecked />
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button>Create account</Button>
                <Button variant="ghost">Cancel</Button>
              </CardFooter>
            </Card>

            <div className="grid content-start gap-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="sunset">Start job</Button>
                <Button variant="neon">Neon</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Abort</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Primary</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="accent">Accent</Badge>
                <Badge variant="neon">Neon</Badge>
                <Badge variant="sunset">Sunset</Badge>
              </div>
              <Tabs defaultValue="map">
                <TabsList>
                  <TabsTrigger value="map">Map</TabsTrigger>
                  <TabsTrigger value="jobs">Jobs</TabsTrigger>
                  <TabsTrigger value="crew">Crew</TabsTrigger>
                </TabsList>
                <TabsContent value="map" className="text-sm text-muted-foreground">Three jobs near Seawall Road.</TabsContent>
                <TabsContent value="jobs" className="text-sm text-muted-foreground">Marina Lights is in progress.</TabsContent>
                <TabsContent value="crew" className="text-sm text-muted-foreground">Rosa and Dev are online.</TabsContent>
              </Tabs>
              <div className="grid gap-2">
                <Progress value={68} />
                <Progress value={45} tone="sunset" />
              </div>
              <Slider defaultValue={[60]} aria-label="Volume" />
            </div>

            <div className="grid content-start gap-4">
              <StatCard label="Revenue" value="$48,210" delta={12.4} trend={[12, 18, 15, 22, 20, 28, 31, 29, 36]} />
              <Alert variant="info">
                <AlertTitle>Storm warning</AlertTitle>
                <AlertDescription>Boats return to the marina by 6 pm.</AlertDescription>
              </Alert>
            </div>

            <div className="flex flex-wrap items-center justify-around gap-4 rounded-xl border-2 border-border bg-card p-4 md:col-span-2 xl:col-span-3">
              <Speedometer value={118} gear={4} size={180} />
              <Vitals health={72} armor={40} />
              <div className="grid gap-3">
                <HeatMeter level={3} />
                <AchievementToast title="Sunset Chaser" description="Watch the sunset from every beach." points={50} rarity="legendary" className="w-80" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
