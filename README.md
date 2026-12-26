# Graphic World — Hannibal Studio

Interactive 3D creative studio portfolio built with Next.js, Three.js, GSAP, Motion, and a RAG-backed concierge.

Visitors land at a three-quarter desk scene inspired by Hannibal's study, pull open the archive drawer, flip through physical two-page dossiers, and inspect live prototypes across four areas: **Graphic Design**, **UI/UX Design** (featuring Keymode's dual dark/light RTL editions), **Paint**, and **Photography**.

## Stack

- **App & UI:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Creative Experience:** Three.js, GSAP, Motion (`motion/react`), Rive (`@rive-app/react-canvas`), Blender (`bpy` asset & turntable scripts)
- **Engineering & QA:** Vite (standalone prototype dev), Vitest, Playwright, Lighthouse CI, GitHub Actions
- **Intelligence:** Vercel AI SDK, OpenAI API, local TF-IDF RAG retriever over the studio archive (`/api/concierge`)

## Project Layout

```text
src/
  app/
    api/concierge/route.ts   # Streaming OpenAI + local RAG fallback endpoint
    layout.tsx / page.tsx    # Next.js shell mounting the 3D studio + Cmd+K concierge
  components/
    studio/StudioShell.tsx   # Full-viewport studio host + keyboard bridge
    ai/StudioConcierge.tsx   # Motion-animated RAG assistant drawer
    creative/RiveEmblem.tsx  # Rive state-machine emblem with vector fallback
    ui/KeymodeArtSwitch.tsx  # GSAP-staggered Keymode dual palette control
  lib/
    rag/                     # Corpus + sub-millisecond IDF retriever
    three/studioCamera.ts    # DPR budgeting, GPU tier detection, damping helpers
    motion/                  # Shared Motion springs & GSAP helpers
pipeline/blender/            # bpy scripts for Draco GLB export & turntable reels
public/
  studio.html                # Optimized 3D studio engine with overlay GPU pause
  games/keymode/             # Live dark.html & light.html RTL mobile prototypes
  assets/                    # Self-hosted WebP plates, fonts & vendor libs
tests/
  unit/                      # Vitest specs (RAG + WCAG contrast tokens)
  e2e/                       # Playwright browser & API smoke suite
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Press `⌘K` (or `Ctrl+K`) anywhere to open the Studio Concierge.

- Without `OPENAI_API_KEY`, `/api/concierge` automatically streams answers from the local RAG index.
- Copy `.env.example` to `.env.local` and set `OPENAI_API_KEY` to enable live OpenAI streaming.
- To iterate on the standalone Keymode prototypes with Vite:

```bash
npm run dev:prototypes
```

## Verification

```bash
npm run typecheck
npm run lint
npm run test:unit
npm run build
npm run test:e2e
```
