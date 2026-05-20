# Cognition — Trade Show Microsite

Auto-rolling fullscreen presentation for a Cognition booth. Built with Next.js 14, Tailwind, Framer Motion.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000 on the booth display and press `F` for fullscreen.

## Controls

- **→ / ←** — next / previous slide
- **Space** — pause / resume auto-advance
- **F** — fullscreen

## Slides

1. Hero — "The world's first Virtual Software Engineer."
2. What is Devin — teammate, not copilot
3. Capabilities
4. Use cases / problems solved
5. Customers
6. Impact stats
7. CTA / booth visit

Edit copy in `components/Slides.tsx`. Adjust slide durations in `app/page.tsx` (`DURATIONS`).
