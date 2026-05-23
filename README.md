# Zero Trust Maturity Assessor

A premium, dark-themed web app that benchmarks an organization's **Zero Trust maturity**
across the five pillars of the [CISA Zero Trust Maturity Model (ZTMM) v2.0](https://www.cisa.gov/zero-trust-maturity-model):
**Identity · Device · Network · Application · Data**.

Answer ten questions, get an instant 1–5 maturity score per pillar, and walk away with a
radar breakdown, a prioritized roadmap, and a shareable summary card.

![Five pillars: Identity, Device, Network, Application, Data](public/shield.svg)

## Features

- **10 questions across 5 pillars** — two per pillar, each mapped to a CISA maturity stage.
- **1–5 scoring** — pillar score = average of its two questions; overall = mean of pillars.
- **Maturity stages** — Traditional → Initial → Advanced → Optimal → Leading.
- **Hand-rolled SVG radar chart** — animated, dependency-free, glows on the dark theme.
- **Prioritized recommendations** — stage-specific next steps, ranked weakest pillar first.
- **Shareable summary card** — exported to PNG (via `html-to-image`) for Slack/LinkedIn/decks.
- **Shareable result links** — answers are encoded in the URL hash so a link reproduces the radar.
- **100% client-side** — nothing is sent anywhere; all scoring happens in the browser.
- **Responsive & accessible** — keyboard-friendly radio groups, reduced-motion support.

## Tech stack

- [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- One runtime dependency: [`html-to-image`](https://github.com/bubkoo/html-to-image) for PNG export
- Plain CSS (custom properties) — no UI framework, no chart library

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to ./dist
npm run preview  # preview the production build locally
```

Requires Node 18+.

## Deploy to Vercel

This repo is deploy-ready. Either:

**Dashboard** — import the repo at [vercel.com/new](https://vercel.com/new). Vercel auto-detects
Vite (`npm run build` → `dist`); no configuration needed (`vercel.json` is included).

**CLI**

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

## Project structure

```
src/
├── App.jsx                 # view orchestration + shared-link hydration
├── data/questions.js       # pillars, questions, stages, recommendations
├── utils/
│   ├── scoring.js          # pillar/overall score + stage resolution
│   └── share.js            # encode/decode answers in the URL hash
└── components/
    ├── Landing.jsx         # hero, pillar strip, "how it works"
    ├── Assessment.jsx      # question flow + progress
    ├── Results.jsx         # radar, scores, recommendations, export
    ├── RadarChart.jsx      # custom animated SVG radar
    ├── ShareCard.jsx       # exportable PNG summary card
    └── Icons.jsx           # inline SVG icon set
```

## Scoring model

Each answer carries a value from **1 (Traditional)** to **5 (Leading)**. A pillar's score is the
average of its two questions; the overall score is the mean of the five pillar scores. Scores map
to stages:

| Score range | Stage       |
| ----------- | ----------- |
| 1.00–1.74   | Traditional |
| 1.75–2.74   | Initial     |
| 2.75–3.74   | Advanced    |
| 3.75–4.49   | Optimal     |
| 4.50–5.00   | Leading     |

## Disclaimer

This is a directional self-assessment aligned with the CISA ZTMM — it is **not** a formal audit or
compliance attestation.

---

Built with React. Pillars and maturity stages aligned with CISA ZTMM v2.0.
