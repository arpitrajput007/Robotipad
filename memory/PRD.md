# ProfitControl Landing — Robot + iPad Hero

## Original problem statement

> "I want my landing page something similar like this, where a very cute bot
> (see screenshot) holds an iPad in his hand and shows dashboard analytics on
> that iPad by scrolling like it's doing on https://www.chaingpt.org/. I want
> the same thing for my landing page for https://d2c-analytics-saas.vercel.app/"

## User choices (gathered)

1. Where to build: **(b)** reusable hero components to drop into their Vercel repo.
2. Robot visual: **(a)** AI-generated 3D-style robot mascot.
3. iPad content: **(a)** D2C analytics mockup.
4. Scroll behavior: **(c)** auto-loop + scroll-pinned scenes.
5. Theme: **(c)** match existing d2c-analytics-saas.vercel.app (dark,
   cyan-purple-pink gradient).

## Architecture

- React 19 + Tailwind + shadcn/ui (pre-wired) + lucide-react.
- No animation library. Scroll pinning via `position: sticky` and a
  scroll listener mapping 0-1 progress to scene index.
- Robot PNG generated once with `gpt-image-1` (via emergentintegrations +
  EMERGENT_LLM_KEY). Composited with `mix-blend-mode: screen` over the
  dark page so the solid-black PNG background drops out.
- iPad content auto-loops via CSS animation, and swaps between three
  scenes via fade transition driven by `sceneIndex`.

## Files implemented

- `frontend/src/App.js` — page shell, Navbar + Hero + BelowFold + Footer.
- `frontend/src/index.css` — design tokens, fonts (Space Grotesk + Inter
  + JetBrains Mono), utilities (brand-gradient, aurora, grid-bg,
  glass-card, ipad-shell, auto-scroll-track, etc.).
- `frontend/src/components/hero/RobotIpadHero.jsx` — orchestrator.
- `frontend/src/components/hero/IpadFrame.jsx`
- `frontend/src/components/hero/DashboardScroller.jsx`
- `frontend/src/components/hero/RobotFallback.jsx`
- `frontend/src/components/hero/Sparkline.jsx`
- `frontend/src/components/hero/Navbar.jsx`
- `frontend/src/components/hero/dashboards/ProfitScene.jsx`
- `frontend/src/components/hero/dashboards/OrdersScene.jsx`
- `frontend/src/components/hero/dashboards/CopilotScene.jsx`
- `frontend/public/robot-mascot.png` — generated mascot.
- `scripts/generate_robot_openai.py` — regeneration script.

## Dates

- 2025-12-19 — Initial MVP delivered: hero + 3 scenes + dashboards + real
  robot mascot + copy guide + below-the-fold features section.

## Backlog (P1 / P2)

- [P1] Prefers-reduced-motion variant (pause auto-scroll + float).
- [P1] Responsive polish under 768px (stack hero, smaller iPad).
- [P2] Hook the KPI numbers into the real analytics backend.
- [P2] Add reveal-on-scroll for the feature cards.
- [P2] Localize ₹/$ based on visitor geography.
