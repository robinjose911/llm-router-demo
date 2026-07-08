# LLM Router Demo — Same prompt. Smarter routing.

[![CI](https://github.com/robinjose911/llm-router-demo/actions/workflows/ci.yml/badge.svg)](.github/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Next.js 15](https://img.shields.io/badge/Next.js-15-black.svg)
![React 19](https://img.shields.io/badge/React-19-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6.svg)

A small Next.js app that compares a premium LLM against Automated LLM Routing (Used Orca Router), side-by-side, on the same prompt — and projects what you'd save at scale.

> Built as a public showcase of auto-routing API cost savings. Both calls flow through OrcaRouter, so you only need one API key.

---

## What it does

1. **Prompt input** — paste any prompt (defaults to a meeting-summarization task).
2. **Two parallel runs**:
   - **Premium baseline** — pick from GPT-5 · Claude Opus 4.7 · Gemini 3 Pro. You can easily extend code to add more.  
   - **OrcaRouter Auto** — model `orcarouter/auto`, the router picks the cheapest live model that can handle the request.
3. **Side-by-side result cards** show the response, the model that actually ran (auto's resolved model is surfaced from the `X-Orca-Resolved-Model` response header), token counts, latency, and per-call cost.
4. **Savings simulator** — log-scale slider from 1k → 10M requests/month projects monthly cost for both setups and the savings between them.

## Tech

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS wired to the AIGist24 design tokens
- Zero external API SDKs — the OrcaRouter client is a tiny `fetch` wrapper
- The OrcaRouter API key lives in a server action; it never touches the browser

## Quick start

```bash
git clone https://github.com/robinjose911/llm-router-demo.git
cd llm-router-demo
npm install

cp .env.example .env.local
# edit .env.local and paste your OrcaRouter key

npm run dev
```

Open <http://localhost:3000>, edit the prompt if you like, hit **Execute Both**, then drag the slider to see savings at scale.

## How cost is computed

OrcaRouter passes upstream provider pricing through with zero markup, and does **not** return a per-call cost in the response. So the app computes cost itself:

```
cost = (prompt_tokens × input_price + completion_tokens × output_price) / 1_000_000
```

The per-model price table lives in [`src/lib/prices.ts`](src/lib/prices.ts). If the router picks a model the table doesn't recognize, the app falls back to a conservative estimate and flags the result with `est.`. Update the table to match the providers' current published prices.

## Project layout

```
src/
  app/
    actions.ts          # server action that fans out both calls in parallel
    layout.tsx          # root layout + Google Fonts (Sora, DM Sans, JetBrains Mono)
    page.tsx            # composes the page
    globals.css         # Tailwind layers + design-token CSS variables
  components/
    Header.tsx
    Hero.tsx            # 135° brand gradient + floating cyan orbs
    Playground.tsx      # prompt + dropdowns + Execute + result cards
    ResultCard.tsx      # per-run card (response, model, tokens, latency, cost)
    SavingsSimulator.tsx # log-scale slider + breakdown cards + hero stat
    Footer.tsx
  lib/
    orca.ts             # OrcaRouter fetch client
    prices.ts           # per-million-token price table (edit me)
    models.ts           # baseline model list + default prompt
```

## Design system

Styling follows the my companys (AIGist24 https://www.aigist24.com/ ) brand tokens — Sora for display, DM Sans for body, JetBrains Mono for numbers and model slugs, a single brand-blue (`#0057FF`) on light surfaces with one 135° hero gradient. Blue-tinted shadows throughout. No yellow CTA used here; the brand-blue Execute button is the single focal action.

## License

[MIT](LICENSE)
