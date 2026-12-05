"use client"

import * as React from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Kbd } from "@/components/ui/kbd"
import { Marquee } from "@/components/ui/marquee"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

/**
 * Block: a full-screen game title menu. ↑/↓ (or Home/End) move between options, Enter picks one,
 * and the panel on the right previews whichever option is focused.
 * Neon Coast block — hook `onSelect` up to your game.
 */

type OptionId = "continue" | "new" | "online" | "settings" | "credits" | "quit"

const options: { id: OptionId; label: string; hint: string }[] = [
  { id: "continue", label: "Continue", hint: "Chapter 4" },
  { id: "new", label: "New game", hint: "" },
  { id: "online", label: "Online", hint: "1,284 live" },
  { id: "settings", label: "Settings", hint: "" },
  { id: "credits", label: "Credits", hint: "" },
  { id: "quit", label: "Quit", hint: "" },
]

const news = [
  "Weekend event: double payouts on harbour jobs",
  "New district unlocked — the Saltmarsh flats",
  "Patch 1.4 notes: smoother driving at night",
  "Crew rankings reset on Monday",
]

const SUN_MASK =
  "linear-gradient(#000 0 50%,transparent 50% 54%,#000 54% 65%,transparent 65% 70%,#000 70% 79%,transparent 79% 86%,#000 86% 92%,transparent 92%)"

export function GameMenu01({ onSelect }: { onSelect?: (id: OptionId) => void }) {
  const [focused, setFocused] = React.useState<OptionId>("continue")
  const [confirmQuit, setConfirmQuit] = React.useState(false)
  const [volume, setVolume] = React.useState([70])
  const [subtitles, setSubtitles] = React.useState(true)
  const listRef = React.useRef<HTMLUListElement>(null)

  const onKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return
    const buttons = Array.from(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement)
    const next =
      e.key === "Home" ? 0
      : e.key === "End" ? buttons.length - 1
      : e.key === "ArrowDown" ? (i + 1) % buttons.length
      : (i - 1 + buttons.length) % buttons.length
    e.preventDefault()
    buttons[next]?.focus()
  }

  const choose = (id: OptionId) => {
    if (id === "quit") setConfirmQuit(true)
    else onSelect?.(id)
  }

  return (
    <div className="dark relative isolate flex min-h-svh flex-col overflow-hidden bg-background text-foreground">
      {/* Backdrop: dusk sky, striped sun, perspective grid. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dusk opacity-60" />
        <div
          className="absolute bottom-[34%] right-[8%] aspect-[2/1] w-[min(70vw,640px)] rounded-t-full bg-sunset opacity-80"
          style={{ maskImage: SUN_MASK, WebkitMaskImage: SUN_MASK }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[38%] origin-bottom opacity-35 [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_top,black,transparent)] [transform:perspective(420px)_rotateX(60deg)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--background)_15%,transparent_70%)]" />
      </div>

      <div className="grid flex-1 gap-10 px-6 py-10 sm:px-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center lg:py-14">
        <div className="grid gap-10">
          <div className="grid gap-1">
            <p className="font-script text-4xl text-secondary neon-text sm:text-5xl">Welcome back to</p>
            <h1 className="font-display text-7xl uppercase leading-[0.82] tracking-[0.02em] sm:text-9xl">
              Night<br />Shift
            </h1>
          </div>

          <nav aria-label="Main menu">
            <ul ref={listRef} onKeyDown={onKeyDown} className="grid w-full max-w-sm gap-1">
              {options.map((o) => (
                <li key={o.id}>
                  <button
                    type="button"
                    onFocus={() => setFocused(o.id)}
                    onMouseEnter={() => setFocused(o.id)}
                    data-active={focused === o.id}
                    onClick={() => choose(o.id)}
                    aria-describedby="game-menu-panel"
                    className="group flex w-full -skew-x-12 items-center justify-between border-l-4 border-transparent px-4 py-2 text-left outline-none transition-[background-color,border-color,padding] focus-visible:ring-2 focus-visible:ring-ring data-[active=true]:border-primary data-[active=true]:bg-primary/15 data-[active=true]:pl-6 motion-reduce:transition-none"
                  >
                    <span className="skew-x-12 font-display text-4xl uppercase leading-none tracking-[0.04em] text-muted-foreground transition-colors group-data-[active=true]:text-primary group-data-[active=true]:neon-text">
                      {o.label}
                    </span>
                    {o.hint && <span className="skew-x-12 font-mono text-xs font-bold text-muted-foreground">{o.hint}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <aside id="game-menu-panel" aria-live="polite" className="rounded-xl border-2 border-input bg-card/85 p-6 backdrop-blur">
          <Panel id={focused} volume={volume} setVolume={setVolume} subtitles={subtitles} setSubtitles={setSubtitles} />
        </aside>
      </div>

      <footer className="border-t-2 border-input bg-background/85 backdrop-blur">
        <div className="flex items-center overflow-hidden">
          <span className="shrink-0 bg-primary px-3 py-1.5 font-display text-lg uppercase text-primary-foreground">News</span>
          <Marquee duration={36} className="py-1.5" gap="3rem">
            {news.map((n) => (
              <span key={n} className="font-mono text-sm">{n}</span>
            ))}
          </Marquee>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border px-6 py-2.5 text-xs text-muted-foreground sm:px-12">
          <span className="flex items-center gap-2"><Kbd>↑</Kbd><Kbd>↓</Kbd> Move</span>
          <span className="flex items-center gap-2"><Kbd>Enter</Kbd> Select</span>
          <span className="flex items-center gap-2"><Kbd>Esc</Kbd> Back</span>
          <span className="ml-auto font-mono">v1.4.0</span>
        </div>
      </footer>

      <AlertDialog open={confirmQuit} onOpenChange={setConfirmQuit}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Quit to desktop?</AlertDialogTitle>
            <AlertDialogDescription>Progress since your last save at the marina will be lost.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => onSelect?.("quit")}>Quit</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function Panel({
  id,
  volume,
  setVolume,
  subtitles,
  setSubtitles,
}: {
  id: OptionId
  volume: number[]
  setVolume: (v: number[]) => void
  subtitles: boolean
  setSubtitles: (v: boolean) => void
}) {
  const title = (t: string) => <h2 className="font-display text-3xl uppercase leading-none tracking-[0.04em]">{t}</h2>

  switch (id) {
    case "continue":
      return (
        <div className="grid gap-4">
          <div className="flex items-center justify-between gap-3">
            {title("Last save")}
            <Badge variant="neon">Autosave</Badge>
          </div>
          <div aria-hidden className="relative aspect-video overflow-hidden rounded-lg border border-border bg-dusk">
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-background/70" />
            <span className="absolute bottom-3 left-3 font-display text-2xl uppercase">Marina docks</span>
          </div>
          <dl className="grid grid-cols-2 gap-3 font-mono text-sm">
            <div><dt className="text-xs text-muted-foreground">Chapter</dt><dd>4 · Low tide</dd></div>
            <div><dt className="text-xs text-muted-foreground">Played</dt><dd>18h 42m</dd></div>
          </dl>
          <div className="grid gap-1.5">
            <div className="flex justify-between text-xs text-muted-foreground"><span>Story</span><span className="font-mono">46%</span></div>
            <Progress value={46} tone="sunset" aria-label="Story progress" />
          </div>
        </div>
      )
    case "new":
      return (
        <div className="grid gap-3">
          {title("New game")}
          <p className="text-sm text-muted-foreground">Start the story from the first night. Your current save stays in its slot.</p>
          <p className="font-mono text-xs text-muted-foreground">3 of 5 slots used</p>
        </div>
      )
    case "online":
      return (
        <div className="grid gap-4">
          {title("Online")}
          <p className="text-sm text-muted-foreground">Join a crew, run jobs together and climb the weekly board.</p>
          <dl className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-muted p-3"><dt className="text-xs text-muted-foreground">Players live</dt><dd className="font-mono text-2xl font-bold text-secondary">1,284</dd></div>
            <div className="rounded-lg bg-muted p-3"><dt className="text-xs text-muted-foreground">Your rank</dt><dd className="font-mono text-2xl font-bold">#312</dd></div>
          </dl>
        </div>
      )
    case "settings":
      return (
        <div className="grid gap-5">
          {title("Quick settings")}
          <div className="grid gap-2">
            <div className="flex justify-between text-sm">
              <span id="game-volume-label">Master volume</span>
              <span className="font-mono text-xs text-muted-foreground">{volume[0]}</span>
            </div>
            <Slider value={volume} onValueChange={setVolume} max={100} step={5} aria-labelledby="game-volume-label" />
          </div>
          <div className="flex items-center justify-between gap-3 text-sm">
            <label htmlFor="game-subtitles">Subtitles</label>
            <Switch id="game-subtitles" checked={subtitles} onCheckedChange={setSubtitles} />
          </div>
        </div>
      )
    case "credits":
      return (
        <div className="grid gap-3">
          {title("Credits")}
          <p className="text-sm text-muted-foreground">Made by a small team who stayed up far too late. Thanks for playing.</p>
        </div>
      )
    case "quit":
      return (
        <div className="grid gap-3">
          {title("Quit")}
          <p className="text-sm text-muted-foreground">Close the game. You’ll be asked to confirm.</p>
        </div>
      )
  }
}
