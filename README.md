# ProfitControl Landing (Emergent)

Full-stack landing page for the D2C analytics SaaS (d2c-analytics-saas)
with a ChainGPT-style robot + iPad scroll-pinned hero.

## Demo user flow

- User lands on the hero. The robot mascot stands behind a dark tablet.
  Inside the tablet, a **live dashboard auto-scrolls**.
- As the user scrolls, the hero is pinned (`sticky`). The **headline +
  iPad content swap across 3 scenes**:
  1. P&L — "Know your real profit. Not just revenue."
  2. Operations — "Find every rupee that leaks. Before it hurts."
  3. AI Co-Pilot — "Ask your business anything. Get answers, not dashboards."
- Below the fold: feature cards + final CTA.

## Reusable hero components

See [`frontend/src/components/hero/README.md`](frontend/src/components/hero/README.md)
for a full drop-in guide. These are the files to copy into the
Vercel-hosted `d2c-analytics-saas` repo.

## Scripts

- `scripts/generate_robot_openai.py` — regenerate the robot PNG using
  `EMERGENT_LLM_KEY` + `gpt-image-1`.

## Tech

- React 19 + Tailwind + shadcn/ui (pre-wired)
- FastAPI (unused by the hero — ready for future backend hooks)
- Single-file image generation via `emergentintegrations`
