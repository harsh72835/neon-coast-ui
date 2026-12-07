"use client"

import * as React from "react"

import { AmmoCounter } from "@/components/ui/ammo-counter"
import { Button } from "@/components/ui/button"
import { DialogueSubtitles } from "@/components/ui/dialogue-subtitles"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { HeatMeter } from "@/components/ui/heat-meter"
import { DamageVignette, HitMarker } from "@/components/ui/hit-marker"
import { Kbd } from "@/components/ui/kbd"
import { MinimapFrame } from "@/components/ui/minimap-frame"
import { MoneyCounter } from "@/components/ui/money-counter"
import { ObjectiveBanner } from "@/components/ui/objective-banner"
import { PauseMenu } from "@/components/ui/pause-menu"
import { Vitals } from "@/components/ui/vitals"
import { WaypointPin } from "@/components/ui/waypoint-pin"
import { WeaponWheel } from "@/components/ui/weapon-wheel"

/**
 * Block: an in-game HUD overlay — vitals, minimap, cash, heat, ammo, a world waypoint, crosshair,
 * radio subtitles, a weapon wheel (Q) and a pause menu (Esc). WASD / arrow keys walk and turn, click the scene or press F
 * to fire, R to reload, Space for the next radio line. The scene, movement and state are a fake demo loop: drive the same
 * components from your real game instead.
 * Neon Coast block.
 */

const ico = (d: string) => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-full" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const WEAPONS = [
  { id: "flare", label: "Flare gun", clipSize: 12, reserve: 36, d: "M4 10h11l3-3h2v6h-2l-1 1H9l-1 5H5l1-5H4z" },
  { id: "nail", label: "Nail gun", clipSize: 30, reserve: 120, d: "M3 9h13v5H9l-1 5H5l1-5H3zM16 10h5M16 13h3" },
  { id: "paint", label: "Paint marker", clipSize: 8, reserve: 24, d: "M14 4l6 6-9 9H5v-6zM12 6l6 6" },
  { id: "camera", label: "Camera", clipSize: 24, reserve: Infinity, d: "M4 8h3l2-2h6l2 2h3v11H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" },
] as const

type WeaponId = (typeof WEAPONS)[number]["id"]

const RADIO = [
  { speaker: "Rosa", line: "Boat’s at the marina. Lights are off on the pier — keep it that way." },
  { speaker: "Rosa", line: "Two lookouts by the boathouse. Quiet, if you can manage it." },
  { speaker: "Theo", line: "Cops are rolling down Seawall Road. You’ve got maybe a minute." },
  { speaker: "Rosa", line: "Get to the pin. I’m not waiting past sunrise." },
]

const KILLS_TO_CLEAR = 3
const START_DISTANCE = 320
const MARINA_BEARING = 35 // degrees; facing this way walks straight at the marina

/** Signed difference between the player's heading and the marina, −180…180. */
const offBearing = (heading: number) => ((heading - MARINA_BEARING + 540) % 360) - 180

type State = {
  weapon: WeaponId
  ammo: Record<WeaponId, { clip: number; reserve: number }>
  reloading: boolean
  shots: number
  hits: number
  kills: number
  lastKind: "hit" | "kill"
  money: number
  heat: number
  health: number
  armor: number
  line: number
  cleared: boolean
  distance: number
  heading: number
  passed: boolean
  banner: null | "cleared" | "blocked"
  log: string
}

type Action =
  | { type: "fire" }
  | { type: "reload" }
  | { type: "reloaded" }
  | { type: "weapon"; id: WeaponId }
  | { type: "next-line" }
  | { type: "hide-banner" }
  | { type: "move"; dir: 1 | -1 }
  | { type: "turn"; deg: number }
  | { type: "restart" }

const initial: State = {
  weapon: "flare",
  ammo: Object.fromEntries(WEAPONS.map((w) => [w.id, { clip: w.clipSize, reserve: w.reserve }])) as State["ammo"],
  reloading: false,
  shots: 0,
  hits: 0,
  kills: 0,
  lastKind: "hit",
  money: 48250,
  heat: 1,
  health: 78,
  armor: 40,
  line: 0,
  cleared: false,
  distance: START_DISTANCE,
  heading: MARINA_BEARING,
  passed: false,
  banner: null,
  log: "",
}

function reducer(s: State, a: Action): State {
  const w = WEAPONS.find((x) => x.id === s.weapon)!
  const ammo = s.ammo[s.weapon]
  switch (a.type) {
    case "fire": {
      if (s.reloading) return s
      if (ammo.clip === 0) return reducer(s, { type: "reload" })
      const shots = s.shots + 1
      const hit = shots % 2 === 1 // every other shot lands — sample logic
      const hits = s.hits + (hit ? 1 : 0)
      const kill = hit && hits % 2 === 0
      const kills = s.kills + (kill ? 1 : 0)
      const cleared = s.cleared || kills >= KILLS_TO_CLEAR
      // Return fire every fourth shot: armor soaks it first.
      const tookHit = shots % 4 === 0
      const armor = tookHit ? Math.max(0, s.armor - 12) : s.armor
      const health = tookHit && s.armor < 12 ? Math.max(12, s.health - 10) : s.health
      return {
        ...s,
        ammo: { ...s.ammo, [s.weapon]: { ...ammo, clip: ammo.clip - 1 } },
        shots,
        hits,
        kills,
        lastKind: kill ? "kill" : "hit",
        money: s.money + (kill ? 250 : 0) + (cleared && !s.cleared ? 1500 : 0),
        heat: kill ? Math.min(5, s.heat + 1) : s.heat,
        armor,
        health,
        cleared,
        banner: cleared && !s.cleared ? "cleared" : s.banner,
        log: kill ? "Target down. +$250" : hit ? "Hit" : tookHit ? "You took a hit" : "Missed",
      }
    }
    case "reload":
      if (s.reloading || ammo.clip === w.clipSize || ammo.reserve === 0) return s
      return { ...s, reloading: true, log: "Reloading" }
    case "reloaded": {
      const need = w.clipSize - ammo.clip
      const take = Math.min(need, ammo.reserve)
      return {
        ...s,
        reloading: false,
        ammo: { ...s.ammo, [s.weapon]: { clip: ammo.clip + take, reserve: ammo.reserve - take } },
        log: "Reloaded",
      }
    }
    case "weapon":
      return { ...s, weapon: a.id, reloading: false, log: `${WEAPONS.find((x) => x.id === a.id)!.label} equipped` }
    case "next-line":
      return { ...s, line: s.line + 1 }
    case "hide-banner":
      return { ...s, banner: null }
    case "move": {
      if (s.passed) return s
      // Progress depends on how squarely you face the marina; walking away adds distance.
      const step = Math.round(12 * Math.cos((offBearing(s.heading) * Math.PI) / 180)) * a.dir
      const distance = Math.max(0, Math.min(600, s.distance - step))
      if (distance > 0) return { ...s, distance }
      if (!s.cleared) return { ...s, distance: 12, banner: "blocked", log: "Clear the boathouse first" }
      return { ...s, distance: 0, passed: true, banner: null, money: s.money + 5000, log: "Mission passed. +$5,000" }
    }
    case "turn":
      return s.passed ? s : { ...s, heading: (s.heading + a.deg + 360) % 360 }
    case "restart":
      return { ...initial, log: "Mission restarted" }
  }
}

export function Hud01({ onQuit }: { onQuit?: () => void }) {
  const [s, dispatch] = React.useReducer(reducer, initial)
  const [wheelOpen, setWheelOpen] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const weapon = WEAPONS.find((w) => w.id === s.weapon)!
  const ammo = s.ammo[s.weapon]
  const radio = RADIO[s.line]
  // Fake camera: the pier slides sideways as you turn and grows as you get closer.
  const off = offBearing(s.heading)
  const scale = Math.max(0.5, 1 + ((START_DISTANCE - s.distance) / START_DISTANCE) * 0.5)
  const pierBox: React.CSSProperties = { left: `calc(50% - ${off * 1.2}%)`, transform: `scale(${scale})`, transformOrigin: "left bottom" }
  const pierBoxCls = "absolute bottom-[27%] aspect-[300/70] w-[34%] transition-[left,transform] duration-200 ease-out motion-reduce:transition-none"

  React.useEffect(() => {
    if (!s.reloading) return
    const t = setTimeout(() => dispatch({ type: "reloaded" }), 900)
    return () => clearTimeout(t)
  }, [s.reloading])

  React.useEffect(() => {
    if (!s.banner) return
    const t = setTimeout(() => dispatch({ type: "hide-banner" }), 3500)
    return () => clearTimeout(t)
  }, [s.banner])

  // Game keys. Ignored while a menu is open or a form field has focus.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (wheelOpen || paused || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      // Keys from inside a menu belong to that menu, even after it closes on this same keypress.
      if (t?.closest("input, textarea, select, [contenteditable=true], [role=dialog], [role=alertdialog]")) return
      const k = e.key.toLowerCase()
      if (k === "w" || k === "arrowup") dispatch({ type: "move", dir: 1 })
      else if (k === "s" || k === "arrowdown") dispatch({ type: "move", dir: -1 })
      else if (k === "a" || k === "arrowleft") dispatch({ type: "turn", deg: -10 })
      else if (k === "d" || k === "arrowright") dispatch({ type: "turn", deg: 10 })
      else if (k === "f") dispatch({ type: "fire" })
      else if (k === "r") dispatch({ type: "reload" })
      else if (k === "q") setWheelOpen(true)
      else if (k === "escape") setPaused(true)
      else if (k === " " && t?.tagName !== "BUTTON") {
        e.preventDefault()
        dispatch({ type: "next-line" })
      } else return
      if (k.startsWith("arrow")) e.preventDefault()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [wheelOpen, paused])

  return (
    <div className="dark relative isolate h-svh min-h-[560px] overflow-hidden bg-background text-foreground select-none">
      {/* Sample scene: dusk sky, sun, skyline and a pier. Replace with your game canvas. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-dusk" />
        <div className="absolute bottom-[38%] left-1/2 aspect-square w-[min(46vw,420px)] -translate-x-1/2 rounded-full bg-sunset opacity-90" />
        <div
          className="absolute inset-x-0 bottom-[38%] h-[30%] bg-background"
          style={{
            clipPath:
              "polygon(0 100%,0 55%,6% 55%,6% 30%,11% 30%,11% 60%,17% 60%,17% 20%,20% 20%,20% 8%,23% 8%,23% 20%,26% 20%,26% 65%,33% 65%,33% 45%,38% 45%,38% 70%,62% 70%,62% 40%,67% 40%,67% 25%,72% 25%,72% 55%,78% 55%,78% 15%,82% 15%,82% 50%,88% 50%,88% 35%,94% 35%,94% 60%,100% 60%,100% 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--sunset-pink)_35%,var(--background)),var(--background))]" />
        <div
          className="absolute inset-x-0 bottom-0 h-[38%] opacity-40 [background-image:linear-gradient(var(--sunset-pink)_1px,transparent_1px),linear-gradient(90deg,var(--sunset-pink)_1px,transparent_1px)] [background-size:64px_32px] [transform-origin:bottom] [transform:perspective(320px)_rotateX(55deg)]"
        />
        {/* The marina pier: deck on posts, two lamps, a moored boat, lamp reflections on the water. */}
        <svg viewBox="0 0 300 70" className={`${pierBoxCls} overflow-visible`} style={pierBox}>
          <g fill="var(--background)">
            <rect x="0" y="34" width="300" height="5" />
            {[8, 46, 84, 122, 160, 198, 236, 274].map((x) => (
              <rect key={x} x={x} y="39" width="4" height="13" />
            ))}
            <rect x="70" y="12" width="2.5" height="22" />
            <rect x="200" y="12" width="2.5" height="22" />
            <path d="M226 33 L232 24 H292 L298 18 L300 33 Z" />
            <rect x="250" y="14" width="22" height="10" rx="1" />
          </g>
          <g fill="var(--accent)" style={{ filter: "drop-shadow(0 0 4px var(--accent)) drop-shadow(0 0 10px var(--accent))" }}>
            <circle cx="71.25" cy="11" r="3" />
            <circle cx="201.25" cy="11" r="3" />
          </g>
          <g stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" opacity=".45">
            <path d="M64 56h14M67 61h8M69 66h4" />
            <path d="M194 56h14M197 61h8M199 66h4" />
          </g>
        </svg>
      </div>

      {/* Click the scene to fire (F does the same from the keyboard). */}
      <div aria-hidden onClick={() => dispatch({ type: "fire" })} className="absolute inset-0 cursor-crosshair" />

      <DamageVignette intensity={Math.max(0, 0.5 - s.health / 100)} hitKey={s.armor + s.health} />

      {/* Same box as the pier, so the pin stays on the deck; counter-scaled to keep its size. */}
      <div className={`pointer-events-none ${pierBoxCls}`} style={pierBox}>
        <div className="absolute left-[42%] top-[48%]" style={{ transform: `translate(-50%, -100%) scale(${1 / scale})`, transformOrigin: "bottom center" }}>
          <WaypointPin tone={s.cleared ? "objective" : "waypoint"} label="Marina" distance={`${s.distance} m`} pulse={!s.passed} />
        </div>
      </div>

      <HitMarker className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" hitKey={s.hits || undefined} kind={s.lastKind} />

      <p role="status" className="sr-only">{s.log}</p>

      {/* Top left: mission tracker */}
      <section aria-label="Mission" className="pointer-events-none absolute left-4 right-4 top-4 sm:left-6 sm:right-auto sm:w-[300px] rounded-lg border-l-4 border-primary bg-background/70 p-3 backdrop-blur sm:top-6">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-secondary">Mission</p>
          {/* Demo marker: delete once real game state drives the HUD. */}
          <p className="rounded border border-accent/60 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">Demo · sample data</p>
        </div>
        <h2 className="font-display text-2xl uppercase leading-none tracking-[0.04em]">Marina Lights</h2>
        <ul className="mt-2 grid gap-1 text-sm">
          <li className="flex gap-2 text-muted-foreground line-through">
            <span aria-hidden className="text-secondary">✓</span> Meet Rosa at the pier
          </li>
          <li className={s.cleared ? "flex gap-2 text-muted-foreground line-through" : "flex gap-2"}>
            <span aria-hidden className={s.cleared ? "text-secondary" : "text-primary"}>{s.cleared ? "✓" : "›"}</span>
            Clear the boathouse <span className="ml-auto font-mono tabular-nums text-muted-foreground">{Math.min(s.kills, KILLS_TO_CLEAR)}/{KILLS_TO_CLEAR}</span>
            <span className="sr-only">{s.cleared ? "(done)" : ""}</span>
          </li>
          <li className={s.passed ? "flex gap-2 text-muted-foreground line-through" : "flex gap-2"}>
            <span aria-hidden className={s.passed ? "text-secondary" : "text-primary"}>{s.passed ? "✓" : "›"}</span>
            Reach the marina <span className="ml-auto font-mono tabular-nums text-muted-foreground">{s.distance} m</span>
            <span className="sr-only">{s.passed ? "(done)" : ""}</span>
          </li>
        </ul>
      </section>

      {/* Top right: cash and heat */}
      <div className="pointer-events-none absolute right-4 top-44 grid justify-items-end gap-1.5 rounded-lg bg-background/70 px-3 py-2 backdrop-blur sm:right-6 sm:top-6">
        <MoneyCounter value={s.money} size="lg" />
        <HeatMeter level={s.heat} pulsing={s.heat >= 4} />
      </div>

      {/* Key hints */}
      <ul aria-label="Controls" className="pointer-events-none absolute left-1/2 top-4 hidden -translate-x-1/2 items-center gap-3 rounded-md bg-background/60 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur lg:flex">
        {[["WASD", "Move"], ["F", "Fire"], ["R", "Reload"], ["Q", "Weapons"], ["Space", "Radio"], ["Esc", "Pause"]].map(([k, l]) => (
          <li key={k} className="flex items-center gap-1.5"><Kbd>{k}</Kbd>{l}</li>
        ))}
      </ul>

      {s.banner === "cleared" && (
        <ObjectiveBanner className="pointer-events-none absolute inset-x-0 top-[32%]" title="Coast is clear" subtitle="Boathouse cleared" reward="+$1,500" />
      )}
      {s.banner === "blocked" && (
        <ObjectiveBanner className="pointer-events-none absolute inset-x-0 top-[32%]" tone="info" title="Not yet" subtitle="Clear the boathouse first" />
      )}
      {s.passed && (
        <div className="absolute inset-x-0 top-[28%] grid justify-items-center gap-4">
          <ObjectiveBanner title="Mission passed" subtitle="Marina Lights" reward="+$5,000" />
          <Button variant="sunset" size="lg" onClick={() => dispatch({ type: "restart" })}>
            Play again
          </Button>
        </div>
      )}

      {/* Bottom centre: radio subtitles */}
      {radio && (
        <DialogueSubtitles
          key={s.line}
          className="pointer-events-none absolute bottom-48 left-1/2 w-[min(92vw,640px)] -translate-x-1/2 sm:bottom-8"
          speaker={radio.speaker}
          speakerColor={radio.speaker === "Theo" ? "var(--secondary)" : undefined}
          line={radio.line}
          continueHint="Space"
        />
      )}

      {/* Bottom left: minimap and vitals */}
      <div className="pointer-events-none absolute bottom-4 left-4 flex items-end gap-3 sm:bottom-6 sm:left-6">
        <MinimapFrame heading={s.heading} className="hidden sm:block">
          <svg aria-hidden viewBox="0 0 100 100" className="size-full">
            <rect width="100" height="100" fill="var(--background)" />
            {/* The map turns under the player; the marina sits ahead when you face it. */}
            <g transform={`rotate(${-off} 50 50)`}>
              <path d="M-30 62h160M38 -30v160M70 30v100M-30 20h100" stroke="var(--border)" strokeWidth="5" />
              <path d="M54 130V-30" stroke="var(--secondary)" strokeOpacity=".35" strokeWidth="12" />
              <path d={`M50 50 V${50 - 38 * Math.min(1, s.distance / START_DISTANCE)}`} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeDasharray="4 3" />
              <circle cx="50" cy={50 - 38 * Math.min(1, s.distance / START_DISTANCE)} r="4" fill="var(--primary)" />
              {!s.cleared && <circle cx="28" cy="72" r="3" fill="var(--destructive)" />}
            </g>
          </svg>
        </MinimapFrame>
        <Vitals health={s.health} armor={s.armor} size={88} />
      </div>

      {/* Bottom right: weapon and ammo */}
      <div className="absolute bottom-4 right-4 grid justify-items-end gap-2 sm:bottom-6 sm:right-6">
        <AmmoCounter weapon={weapon.label} icon={<span className="block size-6">{ico(weapon.d)}</span>} clip={ammo.clip} clipSize={weapon.clipSize} reserve={ammo.reserve} reloading={s.reloading} />
        <button
          type="button"
          onClick={() => setWheelOpen(true)}
          className="flex items-center gap-1.5 rounded-md bg-background/70 px-2 py-1 text-xs text-muted-foreground backdrop-blur outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Kbd>Q</Kbd> Change weapon
        </button>
      </div>

      <Dialog open={wheelOpen} onOpenChange={setWheelOpen}>
        <DialogContent showCloseButton={false} className="w-auto max-w-none border-0 p-0 shadow-none [background:none] sm:max-w-none">
          <DialogTitle className="sr-only">Weapon wheel</DialogTitle>
          <DialogDescription className="sr-only">Arrow keys move, Enter equips, Escape closes.</DialogDescription>
          {/* Arrows preview a slice; a click or Enter equips it and closes the wheel. */}
          <div
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("button")) setWheelOpen(false)
            }}
          >
            <WeaponWheel
              items={WEAPONS.map((w) => ({
                id: w.id,
                label: w.label,
                icon: ico(w.d),
                detail: w.reserve === Infinity ? "∞" : `${s.ammo[w.id].clip} / ${s.ammo[w.id].reserve}`,
              }))}
              value={s.weapon}
              onValueChange={(id) => dispatch({ type: "weapon", id: id as WeaponId })}
              size={300}
            />
          </div>
        </DialogContent>
      </Dialog>

      <PauseMenu
        open={paused}
        onOpenChange={setPaused}
        description="Marina Lights · Chapter 4"
        items={[
          { label: "Resume", onSelect: () => setPaused(false) },
          { label: "Map", hint: "M", disabled: true },
          { label: "Settings" },
          { label: "Quit to menu", destructive: true, onSelect: () => { setPaused(false); onQuit?.() } },
        ]}
      />
    </div>
  )
}
