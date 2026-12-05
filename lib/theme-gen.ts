/**
 * Theme generator for the customiser: turns a handful of seed colours into the full
 * Neon Coast token set for Night (.dark) and Day (:root), keeping text at WCAG AA.
 * Pure functions, no DOM — safe on the server and easy to test.
 */

export type ThemeSeeds = {
  /** Night-mode brand colours (hex). Day versions are darkened automatically. */
  primary: string
  secondary: string
  accent: string
  /** Sunset gradient stops, gold → orange → pink, plus the violet used for dusk and epic. */
  gold: string
  orange: string
  pink: string
  violet: string
  /** Hue (0–360) that tints the night sky neutrals. */
  nightHue: number
  /** Hue (0–360) that tints the day paper neutrals. */
  dayHue: number
  /** Base corner radius in rem. */
  radius: number
}

export type ThemePreset = { id: string; name: string; seeds: ThemeSeeds }

export const presets: ThemePreset[] = [
  {
    id: "neon-coast",
    name: "Neon Coast",
    seeds: { primary: "#ff3d9a", secondary: "#22e5d2", accent: "#ff8f3f", gold: "#ffd447", orange: "#ff8f3f", pink: "#ff3d9a", violet: "#8b3dff", nightHue: 300, dayHue: 65, radius: 0.5 },
  },
  {
    id: "vapor-mall",
    name: "Vapor Mall",
    seeds: { primary: "#c77dff", secondary: "#05ffa1", accent: "#fffb96", gold: "#fffb96", orange: "#ff71ce", pink: "#b967ff", violet: "#01cdfe", nightHue: 285, dayHue: 320, radius: 0.75 },
  },
  {
    id: "toxic-marina",
    name: "Toxic Marina",
    seeds: { primary: "#a6ff3d", secondary: "#3dd6ff", accent: "#ffd23d", gold: "#f6ff3d", orange: "#a6ff3d", pink: "#3dffb0", violet: "#3d7bff", nightHue: 165, dayHue: 110, radius: 0.25 },
  },
  {
    id: "ember-strip",
    name: "Ember Strip",
    seeds: { primary: "#ff5a36", secondary: "#ffb03d", accent: "#ff2e6e", gold: "#ffd447", orange: "#ff7a2e", pink: "#ff2e4d", violet: "#9a2eff", nightHue: 15, dayHue: 45, radius: 0.375 },
  },
  {
    id: "ice-pier",
    name: "Ice Pier",
    seeds: { primary: "#4da8ff", secondary: "#7af0ff", accent: "#c4a3ff", gold: "#e0f4ff", orange: "#7af0ff", pink: "#4da8ff", violet: "#6a5cff", nightHue: 250, dayHue: 215, radius: 1 },
  },
]

/* ---------- colour maths (sRGB ↔ OKLCH, WCAG contrast) */

type RGB = [number, number, number] // 0–1
type LCH = [number, number, number] // L 0–1, C, H degrees

export function hexToRgb(hex: string): RGB {
  let h = hex.replace("#", "").trim()
  if (h.length === 3) h = h.split("").map((c) => c + c).join("")
  const n = parseInt(h.slice(0, 6), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export function rgbToHex([r, g, b]: RGB): string {
  const c = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")
  return `#${c(r)}${c(g)}${c(b)}`
}

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)

function rgbToOklch(rgb: RGB): LCH {
  const [r, g, b] = rgb.map(toLinear)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const H = (Math.atan2(B, A) * 180) / Math.PI
  return [L, Math.hypot(A, B), (H + 360) % 360]
}

function oklchToRgbRaw([L, C, H]: LCH): RGB {
  const a = C * Math.cos((H * Math.PI) / 180)
  const b = C * Math.sin((H * Math.PI) / 180)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    toGamma(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    toGamma(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    toGamma(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ]
}

/** OKLCH → hex, reducing chroma until the colour fits in sRGB. */
export function oklch(L: number, C: number, H: number): string {
  let c = C
  for (let i = 0; i < 40; i++) {
    const rgb = oklchToRgbRaw([L, c, H])
    if (rgb.every((v) => v >= -0.0005 && v <= 1.0005)) return rgbToHex(rgb)
    c *= 0.9
  }
  return rgbToHex(oklchToRgbRaw([L, 0, H]))
}

export function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map(toLinear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

/** Move a colour's lightness (keeping hue and chroma) until it reaches `min` contrast on `bg`. */
export function ensureContrast(hex: string, bg: string, min = 4.5) {
  if (contrast(hex, bg) >= min) return hex
  const [L, C, H] = rgbToOklch(hexToRgb(hex))
  const darker = luminance(bg) > 0.4
  for (let i = 1; i <= 60; i++) {
    const nl = darker ? L - i * 0.012 : L + i * 0.012
    if (nl <= 0 || nl >= 1) break
    const out = oklch(nl, C, H)
    if (contrast(out, bg) >= min) return out
  }
  return darker ? "#000000" : "#ffffff"
}

/** Black-ish or white text, whichever reads better on `bg`; `tint` colours the dark option. */
export function onColor(bg: string, tintHue = 330) {
  const dark = oklch(0.17, 0.05, tintHue)
  return contrast(dark, bg) >= contrast("#ffffff", bg) ? dark : "#ffffff"
}

function rgba(hex: string, a: number) {
  const [r, g, b] = hexToRgb(hex).map((v) => Math.round(v * 255))
  return `rgba(${r},${g},${b},${a})`
}

/* ---------- token generation */

export type Tokens = Record<string, string>

export function generateTheme(seeds: ThemeSeeds): { day: Tokens; night: Tokens } {
  const { nightHue: nh, dayHue: dh } = seeds
  const pHue = rgbToOklch(hexToRgb(seeds.primary))[2]

  // Night: deep tinted sky.
  const nBg = oklch(0.14, 0.045, nh)
  const nCard = oklch(0.2, 0.065, nh)
  const nFg = oklch(0.97, 0.02, pHue)
  const night: Tokens = {
    background: nBg,
    foreground: nFg,
    card: nCard,
    muted: oklch(0.25, 0.075, nh),
    "muted-foreground": ensureContrast(oklch(0.78, 0.06, nh), nCard, 4.5),
    border: oklch(0.34, 0.1, nh),
    input: ensureContrast(oklch(0.55, 0.12, nh), nBg, 3),
  }
  const nPrimary = ensureContrast(seeds.primary, nBg)
  const nSecondary = ensureContrast(seeds.secondary, nBg)
  const nAccent = ensureContrast(seeds.accent, nBg)
  const nDestructive = ensureContrast("#ff4d5e", nBg)
  Object.assign(night, {
    primary: nPrimary,
    "primary-foreground": onColor(nPrimary, pHue),
    secondary: nSecondary,
    "secondary-foreground": onColor(nSecondary, rgbToOklch(hexToRgb(nSecondary))[2]),
    accent: nAccent,
    "accent-foreground": onColor(nAccent, rgbToOklch(hexToRgb(nAccent))[2]),
    destructive: nDestructive,
    "destructive-foreground": onColor(nDestructive, 20),
    health: ensureContrast("#3ee07a", nBg),
    armor: ensureContrast("#4da8ff", nBg),
    "glow-primary": `0 0 0 1px ${rgba(nPrimary, 0.9)}, 0 0 18px ${rgba(nPrimary, 0.45)}`,
    "glow-secondary": `0 0 0 1px ${rgba(nSecondary, 0.9)}, 0 0 16px ${rgba(nSecondary, 0.4)}`,
  })

  // Day: warm tinted paper; brand colours darkened to stay readable.
  const dBg = oklch(0.975, 0.022, dh)
  const dCard = "#ffffff"
  const day: Tokens = {
    background: dBg,
    foreground: oklch(0.2, 0.09, nh),
    card: dCard,
    muted: oklch(0.935, 0.032, dh),
    "muted-foreground": ensureContrast(oklch(0.46, 0.08, nh), oklch(0.935, 0.032, dh), 4.5),
    border: oklch(0.86, 0.05, dh),
    input: ensureContrast(oklch(0.58, 0.07, dh), dBg, 3),
  }
  const dPrimary = ensureContrast(seeds.primary, dBg)
  const dSecondary = ensureContrast(seeds.secondary, dBg)
  const dAccent = ensureContrast(seeds.accent, dBg)
  const dDestructive = ensureContrast("#c41a2e", dBg)
  Object.assign(day, {
    primary: dPrimary,
    "primary-foreground": onColor(dPrimary, pHue),
    secondary: dSecondary,
    "secondary-foreground": onColor(dSecondary),
    accent: dAccent,
    "accent-foreground": onColor(dAccent),
    destructive: dDestructive,
    "destructive-foreground": onColor(dDestructive),
    health: ensureContrast("#14934a", dBg),
    armor: ensureContrast("#1f6fd1", dBg),
    "glow-primary": `0 0 0 1px ${rgba(dPrimary, 0.9)}, 0 4px 14px ${rgba(dPrimary, 0.25)}`,
    "glow-secondary": `0 0 0 1px ${rgba(dSecondary, 0.9)}, 0 4px 12px ${rgba(dSecondary, 0.2)}`,
  })

  // Shared: the sunset stays bright in both modes (text on it uses on-sunset).
  const sunset = {
    "sunset-gold": seeds.gold,
    "sunset-orange": seeds.orange,
    "sunset-pink": seeds.pink,
    "sunset-violet": seeds.violet,
    "on-sunset": onColor(seeds.orange, pHue),
  }
  Object.assign(night, sunset)
  Object.assign(day, sunset)
  return { day, night }
}

/** CSS variables for a style prop: { "--primary": "#…" , … }. */
export function toStyle(tokens: Tokens, radius: number): Record<string, string> {
  const out: Record<string, string> = { "--radius": `${radius}rem` }
  for (const [k, v] of Object.entries(tokens)) out[`--${k}`] = v
  out["--card-foreground"] = tokens.foreground
  out["--popover"] = tokens.card
  out["--popover-foreground"] = tokens.foreground
  out["--ring"] = tokens.primary
  return out
}

/** The CSS to paste over the theme in app/globals.css. */
export function toCss(seeds: ThemeSeeds, name = "Custom") {
  const { day, night } = generateTheme(seeds)
  const block = (sel: string, t: Tokens, withRadius: boolean) =>
    [
      `${sel} {`,
      ...(withRadius ? [`  --radius: ${seeds.radius}rem;`] : []),
      ...Object.entries(t).map(([k, v]) => `  --${k}: ${v};`),
      "  --card-foreground: var(--foreground);",
      "  --popover: var(--card);",
      "  --popover-foreground: var(--foreground);",
      "  --ring: var(--primary);",
      "}",
    ].join("\n")
  return `/* Neon Coast theme: ${name}. Replace the :root and .dark blocks in app/globals.css. */\n${block(":root", day, true)}\n\n${block(".dark", night, false)}\n`
}

/** Pairs worth checking, with their contrast ratio. */
export function contrastReport(seeds: ThemeSeeds) {
  const { day, night } = generateTheme(seeds)
  const rows = (t: Tokens) => [
    { label: "Text on background", ratio: contrast(t.foreground, t.background) },
    { label: "Muted text on card", ratio: contrast(t["muted-foreground"], t.card) },
    { label: "Primary on background", ratio: contrast(t.primary, t.background) },
    { label: "Text on primary", ratio: contrast(t["primary-foreground"], t.primary) },
    { label: "Secondary on background", ratio: contrast(t.secondary, t.background) },
    { label: "Text on sunset", ratio: contrast(t["on-sunset"], t["sunset-orange"]) },
  ]
  return { day: rows(day), night: rows(night) }
}

/* ---------- share links */

const KEYS: (keyof ThemeSeeds)[] = ["primary", "secondary", "accent", "gold", "orange", "pink", "violet", "nightHue", "dayHue", "radius"]

export function encodeSeeds(s: ThemeSeeds) {
  return KEYS.map((k) => (typeof s[k] === "string" ? (s[k] as string).replace("#", "") : String(s[k]))).join("_")
}

export function decodeSeeds(code: string): ThemeSeeds | null {
  const parts = code.split("_")
  if (parts.length !== KEYS.length) return null
  const out: Record<string, string | number> = {}
  for (let i = 0; i < KEYS.length; i++) {
    const k = KEYS[i]
    const v = parts[i]
    if (i < 7) {
      if (!/^[0-9a-f]{6}$/i.test(v)) return null
      out[k] = `#${v.toLowerCase()}`
    } else {
      const n = Number(v)
      if (!Number.isFinite(n)) return null
      out[k] = n
    }
  }
  return out as unknown as ThemeSeeds
}
