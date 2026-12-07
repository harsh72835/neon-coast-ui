import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

/**
 * Social preview cards (Open Graph / X) for the docs site, rendered at build time with next/og.
 * Satori only does flexbox and inline styles, and needs .woff/.ttf fonts — hence the @fontsource devDependencies.
 */

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = "image/png"

const C = {
  bg: "#0d0818",
  fg: "#fff1f8",
  muted: "#bca9d6",
  border: "#3b2766",
  primary: "#ff3d9a",
  secondary: "#22e5d2",
  gold: "#ffd447",
  orange: "#ff8f3f",
  violet: "#8b3dff",
}

const font = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file))

async function fonts() {
  const [bebas, inter, interSemi, mono] = await Promise.all([
    font("bebas-neue", "bebas-neue-latin-400-normal.woff"),
    font("inter", "inter-latin-400-normal.woff"),
    font("inter", "inter-latin-600-normal.woff"),
    font("jetbrains-mono", "jetbrains-mono-latin-700-normal.woff"),
  ])
  return [
    { name: "Bebas Neue", data: bebas, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: inter, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: interSemi, weight: 600 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono, weight: 700 as const, style: "normal" as const },
  ]
}

// Skyline silhouette: [left %, width %, height px]
const SKYLINE: [number, number, number][] = [
  [0, 7, 70], [6, 5, 110], [11, 6, 60], [17, 4, 150], [21, 6, 95], [27, 8, 55], [35, 5, 120], [40, 7, 80],
  [47, 9, 45], [56, 5, 135], [61, 6, 90], [67, 4, 170], [71, 7, 100], [78, 5, 140], [83, 8, 75], [91, 4, 115], [95, 5, 85],
]

export async function ogImage({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  const titleSize = title.length > 22 ? 92 : title.length > 16 ? 108 : title.length > 11 ? 128 : 150
  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", background: C.bg, fontFamily: "Inter", color: C.fg, overflow: "hidden" }}>
        {/* dusk sky */}
        <div style={{ position: "absolute", inset: 0, display: "flex", background: `linear-gradient(180deg, ${C.bg} 0%, #2a0f3f 45%, #5c1650 72%, ${C.bg} 100%)` }} />
        {/* sun */}
        <div
          style={{
            position: "absolute",
            right: 70,
            bottom: 150,
            width: 380,
            height: 380,
            borderRadius: 9999,
            display: "flex",
            background: `linear-gradient(180deg, ${C.gold} 0%, ${C.orange} 50%, ${C.primary} 100%)`,
            boxShadow: `0 0 120px rgba(255,61,154,0.55)`,
          }}
        />
        {/* skyline */}
        {SKYLINE.map(([l, w, h]) => (
          <div key={l} style={{ position: "absolute", left: `${l}%`, width: `${w}%`, bottom: 150, height: h, display: "flex", background: "#140a24" }} />
        ))}
        {/* ground + neon horizon */}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150, display: "flex", background: `linear-gradient(180deg, #3a1040 0%, ${C.bg} 100%)` }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, height: 3, display: "flex", background: C.primary, boxShadow: `0 0 24px ${C.primary}` }} />
        {[1, 2, 3].map((i) => (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, bottom: 150 - i * i * 14, height: 1, display: "flex", background: "rgba(255,61,154,0.35)" }} />
        ))}
        {/* left scrim so text stays readable over the scene */}
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, rgba(13,8,24,0.94) 0%, rgba(13,8,24,0.82) 52%, rgba(13,8,24,0) 78%)" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "56px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 52, height: 52, borderRadius: 10, background: C.primary, color: "#1a0612", fontFamily: "Bebas Neue", fontSize: 32 }}>NC</div>
            <div style={{ display: "flex", fontFamily: "Bebas Neue", fontSize: 40, letterSpacing: 3 }}>NEON COAST</div>
            <div style={{ display: "flex", marginLeft: 8, gap: 6 }}>
              {[C.gold, C.gold, C.gold, C.border, C.border].map((c, i) => (
                <svg key={i} width="28" height="28" viewBox="0 0 24 24">
                  <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" fill={c} />
                </svg>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
            <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontWeight: 700, fontSize: 24, letterSpacing: 4, color: C.secondary, textTransform: "uppercase" }}>{eyebrow}</div>
            <div style={{ display: "flex", fontFamily: "Bebas Neue", fontSize: titleSize, lineHeight: 0.92, marginTop: 10, letterSpacing: 1, textTransform: "uppercase", textShadow: `0 0 28px rgba(255,61,154,0.45)` }}>
              {title}
            </div>
            <div style={{ display: "flex", marginTop: 18, fontSize: 30, lineHeight: 1.35, color: C.muted, maxWidth: 760 }}>{description}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "JetBrains Mono", fontWeight: 700, fontSize: 22 }}>
            <div style={{ display: "flex", padding: "8px 14px", borderRadius: 8, border: `2px solid ${C.secondary}`, color: C.secondary }}>shadcn/ui</div>
            <div style={{ display: "flex", color: C.muted }}>neon-coast-ui.vercel.app</div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() }
  )
}

/**
 * Shorten long descriptions so they fit in three lines on the card. Also spells out symbols the bundled
 * Latin font subsets lack (Satori would otherwise try to download a fallback font at build time).
 */
export function clip(s: string, max = 150) {
  const t = s.replace(/⌘\s?K/g, "Cmd+K").replace(/⌘/g, "Cmd").replace(/→/g, "to")
  return t.length <= max ? t : `${t.slice(0, t.lastIndexOf(" ", max)).replace(/[,;:—–-]\s*$/, "")}…`
}
