// Builds the installable shadcn registry into public/r/*.json.
// Run by `npm run dev` / `npm run build`. Source of truth:
//   - lib/registry-data.json  (which components exist, their deps)
//   - components/ui/*.tsx     (inlined as file content)
//   - blocks/<slug>/page.tsx + components/blocks/<slug>.tsx (the "blocks": whole pages)
//   - app/globals.css         (theme colors, utilities -> the "neon-coast" theme item)
import fs from "node:fs"
import path from "node:path"

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const OUT = path.join(ROOT, "public", "r")

export function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  // Local dev: show the real install URL. To test your own unreleased registry, set NEXT_PUBLIC_SITE_URL=http://localhost:<port> in .env.local.
  return "https://neon-coast-ui.vercel.app"
}

const URL_BASE = siteUrl()
const itemUrl = (name) => `${URL_BASE}/r/${name}.json`
const data = JSON.parse(fs.readFileSync(path.join(ROOT, "lib/registry-data.json"), "utf8"))
const css = fs.readFileSync(path.join(ROOT, "app/globals.css"), "utf8")

// ---------- theme item, parsed from globals.css
function block(re) {
  const m = css.match(re)
  if (!m) throw new Error(`globals.css: block not found ${re}`)
  return m[1]
}
function vars(body) {
  const out = {}
  for (const m of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) out[m[1]] = m[2].trim()
  return out
}
const light = vars(block(/\n:root \{([\s\S]*?)\n\}/))
const dark = vars(block(/\n\.dark \{([\s\S]*?)\n\}/))
const themeBody = block(/@theme inline \{([\s\S]*?)\n\}\n/)
const allTheme = vars(themeBody.replace(/@keyframes[\s\S]*?\n  \}/g, ""))
// shadcn's own init already maps the standard colors and radii; ship only what Neon Coast adds.
const STANDARD = /^(color-(background|foreground|card|card-foreground|popover|popover-foreground|primary|primary-foreground|secondary|secondary-foreground|muted|muted-foreground|accent|accent-foreground|destructive|border|input|ring)|radius-(sm|md|lg|xl))$/
const theme = Object.fromEntries(Object.entries(allTheme).filter(([k]) => !STANDARD.test(k)))

// Self-hosted fonts (open licenses) so an install looks right without a manual Google Fonts step.
// Family names match --font-display / --font-sans / --font-mono / --font-script in globals.css.
const FONT_PACKAGES = ["@fontsource/bebas-neue", "@fontsource/inter", "@fontsource/jetbrains-mono", "@fontsource/yellowtail"]
const FONT_IMPORTS = [
  "@fontsource/bebas-neue/400.css",
  "@fontsource/inter/400.css",
  "@fontsource/inter/500.css",
  "@fontsource/inter/600.css",
  "@fontsource/inter/700.css",
  "@fontsource/jetbrains-mono/500.css",
  "@fontsource/jetbrains-mono/700.css",
  "@fontsource/yellowtail/400.css",
]

function utilities() {
  const out = {}
  for (const f of FONT_IMPORTS) out[`@import "${f}"`] = {}
  for (const m of css.matchAll(/@utility ([\w-]+) \{([\s\S]*?)\n\}/g)) {
    const decls = {}
    // split declarations on ; at depth 0 (values contain commas and parens)
    let depth = 0, cur = ""
    for (const ch of m[2]) {
      if (ch === "(") depth++
      if (ch === ")") depth--
      if (ch === ";" && depth === 0) { push(cur); cur = "" } else cur += ch
    }
    push(cur)
    function push(s) {
      s = s.replace(/\/\*[\s\S]*?\*\//g, "").trim()
      if (!s) return
      const i = s.indexOf(":")
      decls[s.slice(0, i).trim()] = s.slice(i + 1).replace(/\s+/g, " ").trim()
    }
    out[`@utility ${m[1]}`] = decls
  }
  out["@keyframes heat-pulse"] = { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0.35" } }
  out["@keyframes skeleton-sweep"] = { "100%": { transform: "translateX(100%)" } }
  out["@keyframes caret-blink"] = { "0%, 70%, 100%": { opacity: "1" }, "20%, 50%": { opacity: "0" } }
  return out
}

const themeItem = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "neon-coast",
  type: "registry:style",
  title: "Neon Coast theme",
  description: "Colors (Day + Night), fonts, glows and the sunset utilities. Installed automatically with any component.",
  dependencies: ["tw-animate-css", ...FONT_PACKAGES],
  registryDependencies: ["utils"],
  cssVars: { theme, light, dark },
  css: utilities(),
}

// ---------- component items
const items = data.components.map((c) => ({
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: c.slug,
  type: "registry:ui",
  title: c.name,
  description: c.description,
  dependencies: c.dependencies,
  registryDependencies: ["utils", itemUrl("neon-coast"), ...c.registryDependencies.map(itemUrl)],
  files: c.files.map((f) => ({
    path: f,
    type: "registry:ui",
    content: fs.readFileSync(path.join(ROOT, f), "utf8"),
  })),
}))

// ---------- block items (whole pages). Their ui dependencies are read from the imports.
const uiDeps = (files) =>
  [...new Set(files.flatMap((f) => [...fs.readFileSync(path.join(ROOT, f), "utf8").matchAll(/from "@\/components\/ui\/([\w-]+)"/g)].map((m) => m[1])))].sort()
const blockItems = (data.blocks ?? []).map((b) => ({
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: b.slug,
  type: "registry:block",
  title: b.name,
  description: b.description,
  categories: [b.category.toLowerCase()],
  dependencies: b.dependencies,
  registryDependencies: ["utils", itemUrl("neon-coast"), ...uiDeps(b.files).map(itemUrl)],
  files: b.files.map((f) => {
    const page = f.endsWith("/page.tsx")
    return {
      path: f,
      type: page ? "registry:page" : "registry:component",
      target: page ? b.route : f,
      content: fs.readFileSync(path.join(ROOT, f), "utf8"),
    }
  }),
}))

const allItem = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "all",
  type: "registry:block",
  title: "Everything",
  description: "The theme and every Neon Coast component.",
  registryDependencies: [itemUrl("neon-coast"), ...data.components.map((c) => itemUrl(c.slug))],
  files: [],
}

// ---------- write
fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(OUT, { recursive: true })
for (const it of [themeItem, ...items, ...blockItems, allItem]) {
  fs.writeFileSync(path.join(OUT, `${it.name}.json`), JSON.stringify(it, null, 2))
}
fs.writeFileSync(
  path.join(OUT, "registry.json"),
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "neon-coast",
      homepage: URL_BASE,
      items: [themeItem, ...items, ...blockItems, allItem].map(({ $schema, files, cssVars, css, ...rest }) => ({
        ...rest,
        ...(files ? { files: files.map(({ content, ...f }) => f) } : {}),
      })),
    },
    null,
    2
  )
)
console.log(`registry: ${items.length + blockItems.length + 2} items -> public/r (base ${URL_BASE})`)
