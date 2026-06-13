# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

GrowthLab is a paid traffic calculator SPA for Brazilian entrepreneurs, built with **Node + React + Vite**. The full spec is in `growthlab.txt`. The app uses Claude AI to generate personalized paid media recommendations.

## Commands

```bash
npm install        # install dependencies
npm run dev        # start dev server (Vite)
npm run build      # production build
npm run preview    # preview production build
```

## Technical Stack

- **React + Vite** — component-based SPA, no SSR
- **Canvas API** for all charts (line, donut, horizontal bars, funnel trapezoids) — no Chart.js or D3
- CSS custom properties + native Flexbox/Grid
- Google Fonts via `@import`

## Claude API Integration

- Endpoint: `POST https://api.anthropic.com/v1/messages`
- Model: `claude-sonnet-4-20250514`, max tokens: 1500
- Response must be **pure JSON** (no markdown); parse with `JSON.parse()`
- Full system prompt and JSON schema are in `growthlab.txt` (section "ENGINE DE IA")
- Local fallback when API unavailable: hardcoded splits per audience type (B2B → Google 45% + LinkedIn 35% + Meta 20%, etc.)
- The API key will be entered by the user at runtime — do not hardcode it

## Design System

CSS variables (defined in `:root`):
- `--accent-1: #F26029` (primary CTA, orange)
- `--accent-dark: #2A4D4B` (navbar, footer, headings)
- `--bg-principal: #E1D2AA` (main kraft/beige background)
- `--bg-surface: #EEECE6` / `--bg-surface2: #F7F5F0` (cards/inputs)
- Platform colors: `--google-color`, `--meta-color`, `--tiktok-color`, `--linkedin-color`, `--youtube-color`

Fonts (Google Fonts): Tilt Warp (headings), Bricolage Grotesque (body/UI), Space Mono (numbers/KPIs)

## Key Sections & IDs

| ID/Section | Purpose |
|---|---|
| `#simulador` | Main form — scroll target for CTAs |
| Bloco 1–3 | Form groups (Business / Audience / Budget) |
| Bloco 4 | Advanced mode (hidden by default, toggle reveal) |
| Result column | Shows after AI response; initially shows placeholder SVG |
| CTA post-result | WhatsApp CTA — `[NOME]` and `[NUMERO]` are placeholders to fill |

## Form Logic

- **25 fields**, 8 required (campos 1,2,3,4,5,6,15,20)
- Real-time calculations: CPA máximo = ticket × (margin%/100) × 0.30; displayed under field 3
- Minimum investment = goal_clients × CPA max; displayed under field 5
- Advanced mode state persisted in `sessionStorage` (key: `growthlab_advanced`)
- Simulation history in `localStorage` (key: `growthlab_history`, max 5 entries)

## Charts (Canvas API)

1. **Line chart** (hero Card A) — 12-month performance projection; animates via `stroke-dashoffset`
2. **Donut chart** (hero Card B) — investment distribution; fatias animate from 0°
3. **Horizontal bars** (result) — per-platform allocation; animate `width` 0→%
4. **Funnel** (result) — 4 decreasing trapezoids; animate height top-down

All charts update with real AI data after result loads. Initial state shows placeholder data.

## Agent skills

### Issue tracker

Issues live as markdown files under `.scratch/` in this repo. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context repo — one `CONTEXT.md` + `docs/adr/` at the root. See `docs/agents/domain.md`.

## Before Deploying

Replace these placeholders in the final HTML:
- `[NOME DO ESPECIALISTA]` — specialist's name in WhatsApp CTA section
- `[NUMERO]` — WhatsApp number (format: `5511999999999`)
- `[TEXTO SOBRE O PROJETO]` — footer "About" column text (2–3 sentences)
