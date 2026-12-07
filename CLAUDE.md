# Neon Coast UI — notes for Claude

A neon-sunset theme and game-HUD component library for **shadcn/ui**, with a shadcn-style docs site and an installable shadcn registry. GTA6-*inspired* but fully original: no game logos, wordmarks, licensed fonts, characters or real brand names. Keep it that way.

- Owner: Harsh (repo `harsh72835/neon-cost-ui` on GitHub — note the old "cost" typo in the repo name; deployed on Vercel).
- Package manager: **yarn** (yarn.lock is committed; don't add other lockfiles).
- Stack: Next.js (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Radix · cva · shiki · sonner.

## Commands

```bash
yarn dev              # builds the registry into public/r, then next dev
yarn build            # registry + next build (what Vercel runs)
yarn registry:build   # only regenerate public/r/*.json
yarn typecheck        # tsc --noEmit (do this after every change)
```

CI: `.github/workflows/ci.yml` runs on push to main and on PRs: `yarn install --frozen-lockfile`, registry build + check every item file exists, `yarn typecheck`, `next build`. Keep yarn.lock in sync or install fails.

`public/r` is generated and git-ignored. If `.next/types` complains about a new route, rerun `yarn dev`/`yarn build`.

## Layout

| Path | What |
| --- | --- |
| `components/ui/*.tsx` | The 91 components users install (72 web + 19 in the Game HUD group) |
| `components/blocks/<slug>.tsx` + `blocks/<slug>/page.tsx` | Blocks (whole pages, `registry:block`): component + route page. `blocks/index.tsx` maps slug → page for `/view/<slug>` (full-screen, header/footer hidden by `components/site/site-chrome.tsx`); `/blocks` lists them in iframes. Registry ui deps are derived from imports |
| `examples/<slug>-demo.tsx` | Live demo for each component page; registered in `examples/index.tsx` |
| `lib/registry-data.json` | Source of truth for the docs + registry: `groups`, and per component `slug, name, group, description, files, dependencies, registryDependencies, usage, props, isNew?` |
| `scripts/build-registry.mjs` | Writes `public/r/<slug>.json`, `neon-coast.json` (theme item from `app/globals.css`), `all.json`, `registry.json`. Uses `NEXT_PUBLIC_SITE_URL` or Vercel's production URL |
| `app/` | Home, `/docs`, `/docs/installation`, `/docs/theming`, `/docs/components/[slug]`, `/themes` (theme customiser), 404, sitemap |
| `components/docs/*` | Docs UI: code block (shiki), preview tabs, install tabs, steps, pager, sidebar, theme toggle |
| `components/site/*` | Header (⌘K search), footer, logo, mobile nav, theme customiser |
| `lib/theme-gen.ts` | Customiser engine: seeds → full token set for Night/Day with WCAG AA checks; presets; share-link encoding |
| `app/globals.css` | The theme: tokens in `:root` (Day) and `.dark` (Night, default), `@theme inline`, utilities `bg-sunset`, `bg-dusk`, `text-sunset`, `border-sunset`, `neon-text`, docs code-block/steps styles |

## Design rules

- **Tokens:** keep shadcn names (`background, foreground, card, muted, muted-foreground, border, input, primary, secondary, accent, destructive, ring`) plus `sunset-gold/orange/pink/violet`, `on-sunset`, `health`, `armor`, `glow-primary`, `glow-secondary`. Night = pink primary, teal secondary, orange accent on deep violet; Day = darker versions on warm cream.
- **Type:** Bebas Neue display (uppercase, tracking), Inter body, JetBrains Mono for numbers/code, Yellowtail script for one `neon-text` line per view at most.
- **Sunset gradient** once per view (hero CTA, featured plan, a tile). Depth via neon glows, not drop shadows. HUD bars are slanted (−skew-x-12).
- **Both themes must pass WCAG AA** for text. Check Day especially (gold/yellow on cream fails — use `accent` or `muted-foreground` there).
- **Components:** shadcn API style — function components, `data-slot`, `cn()`, cva variants, `asChild` via Radix Slot where useful, controlled + uncontrolled (`value`/`defaultValue`/`onValueChange`). New (non-shadcn) components say so in a comment.
- **Accessibility:** real roles (meter, radiogroup, timer, status…), keyboard support for custom widgets, `sr-only` text for state, decorative SVG `aria-hidden`, respect `prefers-reduced-motion` (`motion-reduce:` classes). Self-contained keyframes ship as `<style href=… precedence="default">` inside the component.
- **Sidebar collapsed mode:** buttons are `<Icon /><span>Label</span>`; the last span is visually hidden when collapsed.

## Adding a component

1. `components/ui/<slug>.tsx`
2. `examples/<slug>-demo.tsx` + entry in `examples/index.tsx`
3. Entry in `lib/registry-data.json` (set `isNew: true`; clear older `isNew` flags when a new batch lands)
4. `yarn typecheck`, then check the page in both themes with `yarn dev`
5. If the count changes, update the numbers in `README.md`

## Other places this project lives

- **Design system artifact** "Neon Coast" on claude.ai (live previews, per-component READMEs, `index.d.ts`): https://claude.ai/artifact/7ZnwdPPvNruk4jqHu7oT2Y — built from the same sources with a preview bundler in the old chat's cloud workspace (not in this repo). If components change, it needs a republish from claude.ai.
- **Docs mockup** (design canvas): https://claude.ai/artifact/PfJ1xDi3PoZMXG3ErDwc4o

## Status (Dec 5, 2026)

Done: full shadcn web set restyled · Neon Coast originals (Marketing group: pricing, feature, testimonial, countdown, marquee, glitch text, hero banner; plus stat card, timeline, stepper, rating, tag input, file dropzone, notification center) · 19 game-HUD components · docs site with ⌘K search · theme customiser at `/themes` · deployed on Vercel at https://neon-coast-ui.vercel.app (old `neon-cost-ui` domain redirects; `NEXT_PUBLIC_SITE_URL` set) · Blocks: dashboard-01/02, settings-01, login-01/02, signup-01, landing-01, pricing-01, game-menu-01, hud-01 at `/blocks`, install tested in a fresh Next 15 + shadcn app.

Install gotchas (found in that test — keep the docs saying so):
- The `neon-coast` theme only replaces shadcn init's colors/fonts when added **on its own**. Pulled in as a registryDependency, the CLI adds the extra vars but keeps existing `--background`, `--primary`, `--font-sans`…
- Fonts ship with the theme item as `@fontsource/*` deps + `@import "@fontsource/…/<weight>.css"` css keys (shadcn CLI writes them into the user's globals.css). Tested Dec 6, 2026: all four load self-hosted. Family names must match the `--font-*` vars.
- Don't run `yarn build` while `yarn dev` is up — both write `.next` and the dev server loses its CSS (404s).

Open items:
1. ~~Vercel domain~~ — done.
2. **Blocks** — done Dec 7: dashboard-02, login-02, hud-01. Next ideas: landing-02, pricing-02, settings-02, a garage/inventory block.
3. Launch polish — ~~OG images per page~~ (done Dec 7: `lib/og.tsx` + `opengraph-image.tsx` in app/, blocks/, themes/, docs/, docs/components/[slug]; fonts from `@fontsource/*` devDependencies because Satori needs .woff — keep card text to Latin, `clip()` spells out ⌘), changelog page, "copy as prompt" / "Open in v0".
4. Ideas — accessibility pass with axe, motion toggle, Figma kit, showcase apps, MCP-friendly registry metadata.
5. **Raise at the very end (Harsh asked):** short install names `npx shadcn add @neon-coast/<name>` — document the `components.json` `registries` entry `"@neon-coast": "https://<site>/r/{name}.json"`, switch docs commands, and submit to shadcn's registry directory (PR adding to `apps/v4/registry/directory.json` in shadcn-ui/ui, run `pnpm validate:registries`).
