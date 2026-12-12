# Desk Brief

A sales-desk briefing generator for energy and environmental-commodity trading.
Pick a product and a region, enter the client, and it produces a structured
Markdown brief to prepare for a call.

> Portfolio copy of a personal project. Bring your own Supabase project to run it.

## What it does

- Choose from products such as EU ETS carbon allowances, Guarantees of Origin,
  RECs/I-RECs, PPAs, biomethane certificates and CBAM/CSRD compliance.
- Choose a market region (Netherlands, Germany, UK, Nordics, North America…).
- Generates a client-ready briefing, rendered from Markdown.

## Tech stack

- **Frontend:** React, Vite, `marked` for Markdown rendering.
- **Backend:** Supabase Edge Functions (TypeScript/Deno) for brief generation.

## Getting started

```bash
npm install
cp .env.example .env     # your own Supabase values
npm run dev
```

## Notes

Cleaned, standalone copy for public viewing — no secrets or environment files included.
