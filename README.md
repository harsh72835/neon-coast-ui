# Neon Coast UI

A neon-sunset theme and game-HUD components for [shadcn/ui](https://ui.shadcn.com), with a docs site and an installable shadcn registry. 72 web components + 19 game-HUD pieces.

An original fan theme. Not affiliated with any game studio.

## Run locally

```bash
npm install
npm run dev        # builds the registry into public/r, then starts Next.js on :3000
```

Requires Node 18.18+ (20+ recommended).

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo. The defaults are right (Framework: Next.js, Build: `npm run build`).
3. Deploy. The registry picks up the production URL automatically (`VERCEL_PROJECT_PRODUCTION_URL`).
4. Optional env vars (Project → Settings → Environment Variables), then redeploy:
   - `NEXT_PUBLIC_SITE_URL` — your custom domain, e.g. `https://neoncoast.dev`
   - `NEXT_PUBLIC_GITHUB_URL` — shows a GitHub link in the header

Check it worked:

```bash
curl https://<your-site>/r/registry.json
npx shadcn@latest add https://<your-site>/r/button.json   # in any shadcn project
```

## How it's organised

| Path | What |
| --- | --- |
| `components/ui/*` | The 91 components (the source users install) |
| `examples/*-demo.tsx` | Live demo on each component page; also shown as its code |
| `lib/registry-data.json` | Component list: names, groups, deps, usage, props |
| `scripts/build-registry.mjs` | Builds `public/r/*.json` (one item per component, `neon-coast` theme, `all`) |
| `app/` | Docs site: home, `/docs`, `/docs/installation`, `/docs/theming`, `/docs/components/[slug]` |
| `app/globals.css` | The theme. The `neon-coast` registry item is generated from it |

## Add a component

1. Put the file in `components/ui/`.
2. Add a demo at `examples/<slug>-demo.tsx` and register it in `examples/index.tsx`.
3. Add an entry to `lib/registry-data.json`.
4. `npm run dev` — the page and registry item appear.
