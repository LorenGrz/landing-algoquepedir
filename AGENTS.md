# AGENTS.md

Single source of truth for humans and AI agents (Codex, Cursor, Claude, others) working on **landing-algoquepedir**. If this file and the code disagree, the code wins - fix this file.

## Documentation map (read this instead of the code)

1. `AGENTS.md` (this file) - map, how we work, workflow contract.
2. `.agents/CONTEXT.md` - current stack/architecture snapshot and repo facts.
3. `docs/plans/HANDOFF.md` - current state and how to resume, read first if work is mid-flight.
4. `docs/decisions/` - ADRs: why a non-trivial trade-off was decided the way it was.

## Purpose

Sitio estático de portfolio para [Algo Que Pedir](https://github.com/LorenGrz/AlgoQuePedir): una app de pedidos de
comida a locales cercanos (app del cliente en React, panel del local en Svelte, API REST en Kotlin con Spring Boot),
proyecto académico grupal de la UNSAM.

## Stack

- Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript. npm, Node 22 (as in `deploy.yml`).
- No Tailwind: the styles are the taste kit (`public/assets/`, tasteskill 2.5.1) plus `public/site.css`.
- `basePath` is `/landing-algoquepedir` only under GitHub Actions; every asset URL goes through `asset()` in
  `lib/site.ts`, since static export does not prefix plain `<link>`, `<script>` or `<img>` URLs.

## Commands

- `npm run dev`: local dev server.
- `npm run build`: the static export in `out/` (what CI builds and deploys).
- `bash design/capture.sh [name ...]`: renders `design/screens/<name>.html` to `public/screens/<name>-<w>.webp`
  (needs `google-chrome-stable` and ImageMagick). `h-trio` is made of the `u1`-`u3` captures: capture those first.

## App screens (redesign, ADR 0002)

- Unlike the sibling landings, the app pictures here are **not** screenshots of the app's repo: its front is out
  of date, so they are a redesign made for this page (Loren's decision, no note on the page). Do not "fix" them
  back to real captures without asking Loren.
- Source: `design/screens/app.css` (palette and type of the page's deal) and one HTML per screen: `u1-inicio`,
  `u2-local`, `u3-checkout`, `u4-pedido`, `u5-perfil` (phone, 390x844 at 3x), `c1-pedidos`, `c2-plato` (shop
  panel, 1280x720 at 2x) and `h-trio` (the hero: `u1`-`u3` in bezels on a transparent ground). Food photos in
  `design/img/` come from the app repo.
- Every fact a screen shows must be backed by the app's code: order states and transitions (`Pedido.kt`),
  4 payment methods and the 5% surcharge outside cash, the 10% delivery (`Delivery.kt`), coupons, the dish price
  formula (`Plato.kt`), user criteria and their combination (`Usuario.kt`), certified shops (score 4+), 7 days to
  rate. Shop and dish names come from the backend loaders. No map, live courier, food categories or sales metrics.

## Design (taste skill)

The page was built with the `design-taste-frontend` skill (tasteskill 2.5.1). Kind: software.

- **Map:** `app/layout.tsx` (head: kit CSS, the `:root` block, the entrance and moment guards), `app/page.tsx`
  (the screens in order), one component per section in `components/`, page CSS in `public/site.css`, kit files in
  `public/assets/` (unchanged copies: never edit them, the gate fails `kit-edited`).
- **Deal:** hero `centred`, nav `nav-centre`, close `close-word`, footer `footer-dark`, rhythm `space`, buttons
  `solid`, lit ground `sky`, effect `fluted-glass` in the hero window (also on the feature panels, held still),
  moment `liquid-type` on the `#estados` statement, palette `cool-grey-cobalt`, type `schibsted` (Schibsted
  Grotesk + JetBrains Mono), radius `round`.
- **Brand:** Material Symbols `takeout_dining` (inline SVG in `components/Logo.tsx`, also in `public/favicon.svg`
  and the redesigned screens) in the cobalt accent `#1f2de6`.
- **Sections:** hero (`h-trio`: home, a shop's menu, checkout) · `#local` (the shop panel's orders board,
  `c1-pedidos`) · `#funciones` (2x2: `c2-plato`, `u4-pedido`, `u5-perfil` and the React/Svelte/Spring Boot hub
  diagram) · `#estados` (the statement and the order-states diagram) · `#faq` · `#stack` (12 real tool icons) ·
  `footer.closing`. A phone gets the hero's middle phone only and the shop panel cut at the right.
- **Kit scripts** load after hydration (`components/KitScripts.tsx`), so React never meets DOM it did not render.
- **Icons** in `public/assets/icons/` come from `icons.mjs fetch ... --colour` and `icons.mjs scan out/index.html`.

### Rerun the gate

From the repo root, with Node 22 and Chrome (`CHROME_PATH=/usr/bin/google-chrome-stable`; the skill at `<skill>`):

```bash
npm run build
node <skill>/scripts/gate.mjs --start out/index.html --root out --kind software --category "app de pedidos de comida a locales cercanos" --primary "Ver el código"   # once per build; add --new for a new one
node <skill>/scripts/gate.mjs out/index.html
```

Rebuild before every run. Waivers live in `.taste-skill/waivers.json` (one: `centre-axis` on the h1, whose
inline logo mark the checker does not count); `.taste-skill/` and `shots/` are not committed.

## Workflow contract

| Rule | Documented | Enforced by |
|---|---|---|
| Single branch flow - `master` is both base and release branch | this section | nothing (convention only) |
| Work on `feat/`, `fix/` or `docs/` branches, PR to `master`, merge commit | this section | nothing (convention only) |
| Conventional Commits | this section | nothing (convention only) |
| CI: Deploy to GitHub Pages (deploy.yml): push to `master`, workflow_dispatch | this section | nothing requires it to pass before merge |

Changing any rule above: update this table and every enforcement point in the same change, and record it in `docs/decisions/`.

## Documentation rules

- Any decision with a real trade-off (architecture, a hard-to-reverse library/service choice, data model, security trade-off) gets a new ADR under the ADR directory above.
- When work pauses mid-flight, update `docs/plans/HANDOFF.md` before stopping, not after.
- A change that alters architecture, env vars, commands, or deploy updates `AGENTS.md` and `.agents/CONTEXT.md` in the same change.
