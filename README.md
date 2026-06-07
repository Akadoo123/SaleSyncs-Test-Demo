# SaleSyncs — B2B2C AI Revenue OS (Clickable Booth Demo)

> **From partner data to AI action, field execution, B2C sell-out, and revenue recovery.**

A polished, **front-end-only** clickable demo for **SaleSyncs**, a B2B2C AI CRM /
Revenue Growth OS. Built for booth presentations, investor demos, and quick
2–3 minute product storytelling.

> ⚠️ **This is a clickable demo only — not a production product.**
> No real backend, no database, no authentication. All data is mock data held in
> local state / static TypeScript files.

---

## Overview

SaleSyncs is designed for businesses that sell through **B2B partners** who then
sell to **B2C end users** (e.g. Air4 loans machines to service centers and earns
recurring revenue from consumables). The demo shows the full loop from data
collection → AI analysis → recommendation → field execution → B2C sell-out →
revenue recovery → fraud control.

The core demo story:

> *Center B used to reorder regularly, but order frequency is dropping. SaleSyncs
> combines human qualitative input, ERP reorder data, sales visit activity,
> frontline staff behavior, and B2C sell-out signals. AI detects a dormant risk,
> recommends next best actions, assigns tasks to sales, tracks the field visit,
> activates a partner campaign, monitors B2C redemption, calculates incentive,
> and flags unusual claims.*

---

## Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (custom design tokens for the SaleSyncs CI)
- **lucide-react** icons
- **Recharts** for charts
- **localStorage** for language + theme persistence
- Mock data in `src/data/*`

---

## Run Locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

To build for production:

```bash
npm run build
npm run start
```

---

## Pages / Screens

| Route | Module | Description |
|---|---|---|
| `/` | — | Landing / demo home (pitch-style hero) |
| `/dashboard` | — | Executive dashboard (KPIs + charts) |
| `/flow` | 1.1–15 | Clickable flow diagram with module detail drawer |
| `/partner360` | 1.1, 1.2 | Partner 360 (qualitative form + quantitative sync) |
| `/ai-health` | 2 | AI partner health (score, radar, diagnosis) |
| `/recommendations` | 3 | AI next best actions |
| `/action-board` | 4 | Human action kanban + feedback loop |
| `/field-checkin` | 8 | GPS check-in / route tracking (phone mockup) |
| `/visit-log` | 9 | Daily visit activity log |
| `/campaign` | 10 | Partner campaign activation checklist |
| `/sellout` | 12 | B2C sell-out / redemption funnel |
| `/revenue-recovery` | — | Before / after revenue recovery |
| `/addons` | — | Add-on module index |
| `/addons/lead-scraper` | 5 | B2B lead scraper |
| `/addons/commission` | 6 | Commission calculator + simulator |
| `/addons/competitor` | 7 | Competitor daily report |
| `/addons/frontline` | 11 | Frontline staff performance |
| `/addons/feedback` | 13 | Customer feedback / NPS |
| `/addons/equipment` | 14 | Machine / equipment usage check |
| `/addons/fraud` | 15 | Fraud / anomaly detection |

**Core modules:** 1.1, 1.2, 2, 3, 4, 8, 9 — shown as solid blue/green cards with a
**Core** badge.
**Add-on modules:** 5, 6, 7, 10, 11, 12, 13, 14, 15 — shown with a dashed purple
border and an **Add-on** badge.

---

## Guided Demo Walkthrough

Click **Start 2-min Demo** in the top nav (or **Start Demo Walkthrough** on the
dashboard) to open a floating guide panel that steps a presenter through the full
story (Dashboard → Center B → Inputs → AI Health → Recommendation → Task →
Check-in → Visit Log → Campaign → Redemption → Revenue Recovery → Fraud).

---

## Language Switch (EN / TH)

- A segmented **EN / TH** toggle lives in the top navigation.
- Switching updates the whole UI instantly.
- The selected language is saved in `localStorage` (`salesyncs-lang`).
- Default language: **English**.
- A lightweight custom i18n is used (no heavy library):
  - `src/lib/i18n.ts` — `translate(lang, key)` with dot-notation keys.
  - `src/lib/translations/en.ts` and `src/lib/translations/th.ts` — dictionaries.
- Thai uses natural business Thai and the layout is built to wrap longer Thai text.

---

## Dark / Light Theme

- A theme toggle (moon / sun) lives in the top navigation.
- Default theme: **Dark** (matches the SaleSyncs pitch CI).
- The selected theme is saved in `localStorage` (`salesyncs-theme`).
- Implemented with a `.light` / `.dark` class on `<html>` plus CSS variables in
  `src/app/globals.css` and tokens in `tailwind.config.ts`.

---

## Where Mock Data Lives

- `src/data/mockData.ts` — partners, KPIs, chart data, staff, redemptions,
  leads, fraud alerts, competitors, reviews, etc.
- `src/data/modules.ts` — the module catalog (core vs add-on, routes, drawer copy).
- `src/data/nav.ts` — navigation structure (sidebar, bottom nav).

There is no backend — all forms update local React state and show a toast.
"Mock Sync / Import / Connect" buttons simulate a successful sync state.

---

## Customizing Branding

- **Design tokens / colors:** `tailwind.config.ts` (brand blue/green/purple/cyan,
  status colors) and CSS variables in `src/app/globals.css`.
- **Gradient:** `bg-primary-gradient` utility (`linear-gradient(135deg, #5B7CFA,
  #8B5CF6, #9AD67A)`).
- **Logo mark:** `src/components/brand/Logo.tsx` (CSS-gradient "M" SVG).
- **Background watermark:** `src/components/brand/Watermark.tsx` (subtle abstract
  "M").
- **Wordmark:** the text "SaleSyncs" is used everywhere (never "SaleSync").

---

## Adding / Editing Modules

1. Add or edit the module entry in `src/data/modules.ts` (id, `isCore`, `route`,
   and drawer detail copy).
2. Add translations for `modules.<id>` and `moduleDesc.<id>` in both
   `src/lib/translations/en.ts` and `th.ts`.
3. If it needs a dedicated screen, create a page under
   `src/app/(app)/...` and (for add-ons) add it to `addonNav` in `src/data/nav.ts`.

Reusable building blocks live in:

- `src/components/layout` — TopNav, Sidebar, BottomNav, AppShell, toggles, toasts
- `src/components/ui` — Primitives (PageHeader, Card, KpiCard, ChartCard, etc.),
  Badges, Modal/Drawer, MockSyncButton
- `src/components/forms` — dropdown + textarea form fields
- `src/components/brand` — Logo, Watermark
- `src/components/demo` — the guided walkthrough panel

---

## Responsive

- **Desktop:** sidebar + full dashboard layout (best for a booth laptop).
- **Tablet:** collapsible sidebar, responsive grids.
- **Mobile:** bottom navigation, stacked cards, tables become scrollable, forms
  are touch-friendly, flow diagram wraps. Thai text wraps without breaking layout.

---

## Notes

This project is a **storytelling demo**. Numbers, partners, and "AI" outputs are
illustrative mock values chosen to make the SaleSyncs value story clear within
2–3 minutes at a booth.
