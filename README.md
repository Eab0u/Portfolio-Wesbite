# Rahul Manchanda-Izquierdo — Portfolio

Personal portfolio website. Dark, cinematic, F1-inspired design system. Built with React, TypeScript, and Vite.

## Stack

- **React 18** + **TypeScript**
- **Vite** — build tooling
- **GSAP** + **ScrollTrigger** — scroll-driven animations
- **Space Grotesk / Inter / JetBrains Mono** — typography

## Design System

All visual decisions are documented in [`design.md`](./design.md). The theme is "Kinetic Telemetry" — deep midnight-navy backgrounds, neon cyan (`#00D4FF`) and red (`#FF1E4B`) accents, sharp 0px corners, monospace data labels. Everything references that file before any component is written.

Reference images and the motion video used to derive the design system live in [`/reference`](./reference/).

## Project Structure

```
/
├── public/
│   └── assets/           # Runtime assets (images, video)
│       ├── hero-assembled.png
│       ├── hero-exploded.png
│       └── hero-animation.mp4
├── reference/            # Design reference (not shipped)
│   ├── design-ref-cinematic.png
│   ├── design-ref-wireframe.png
│   └── design-ref-animation.mp4
├── src/
│   ├── components/
│   │   ├── CursorTrail.tsx   # Canvas-based neon cursor trail
│   │   ├── LoadingScreen.tsx # Video intro + fade-out transition
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx      # Telemetry pod cards
│   │   ├── Skills.tsx        # Animated metric bars + chip tags
│   │   └── Contact.tsx
│   ├── App.tsx               # Loading phase state machine
│   ├── main.tsx
│   └── index.css             # All styles + design tokens
├── design.md                 # Full design system spec
└── vite.config.ts
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Placeholders to Fill In

Before shipping, update the following in `src/components/Projects.tsx`:

| Project | What to add |
|---|---|
| Catalan Petition Website | Live site URL + GitHub repo URL |
| UMD Nutrition Tracker | GitHub repo URL |
| DataAids | GitHub repo URL (live site already set) |
| NLP Healthcare Model | Paper/report URL if available |

Each `[IMAGE]` placeholder in a project card can be swapped by replacing `<ImagePlaceholder />` with `<img src="..." alt="..." />`.

## License

MIT
