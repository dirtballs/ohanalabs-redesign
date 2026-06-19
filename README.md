# Ohana Labs — Site Redesign

A redesigned version of ohanalabs.app, built as a Next.js app for preview.

## Design direction

- **Palette**: warm paper (#FAFAF7) background, near-black ink text, deep ocean teal (#0E5C5C) accent
- **Typography**: Fraunces serif for headlines + Inter for body, self-hosted via next/font
- **Layout**: editorial, asymmetric, product-first — real screenshots above the fold instead of gradient cards
- **Iconography**: custom monoline SVG plumeria mark instead of emoji
- **Restraint**: one border radius (8px for buttons, 16px for image frames), one shadow recipe, one accent color

## Preview screenshots

See `/screenshots/` for full-page captures of every page:

- `homepage.png` — landing page (hero, apps, kitchen teaser, founder letter, footer)
- `steady.png` — Steady app detail page
- `skylight.png` — Skylight app detail page
- `steady-support.png` — Steady support page
- `steady-privacy.png` — Steady privacy page
- `skylight-support.png` — Skylight support page
- `skylight-privacy.png` — Skylight privacy page
- `privacy.png` — site-wide privacy policy
- `terms.png` — terms of use

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Stack

- Next.js (App Router)
- Tailwind CSS v4
- TypeScript
- next/font (Fraunces + Inter)