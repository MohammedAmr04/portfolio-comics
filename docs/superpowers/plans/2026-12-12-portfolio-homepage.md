# Portfolio Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the starter page with the first usable version of The Curious Multiverse portfolio, using verified CV facts and the approved Cairo comic direction.

**Architecture:** Keep the homepage as a server-rendered App Router composition of small section components. Use semantic anchor navigation styled as a spider-web map, scoped CSS Modules, the user-provided portrait, and the user-provided CV download. No client-side interaction is needed for this first pass.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Lucide React.

## Constraints

- Preserve the exact tagline: `Curious soul who loves trying weird and new things.`
- Use the confirmed portfolio spelling `Tolido`.
- Use only facts from the CV and approved project conversations; do not invent project URLs.
- Keep keyboard navigation, readable contrast, reduced motion, and responsive layout.
- Memory Archive remains excluded.
- Do not add analytics, WordPress, or form delivery integrations.

## Tasks

### Task 1: Build the first homepage

**Files:**
- Modify `src/app/page.tsx` to compose the portfolio section components.
- Add small components under `src/components/portfolio/` for header, hero, web navigation, About/Character Sheet, Projects, Experience/IEEE, Skills, Education, Contact, and footer.
- Add scoped CSS Modules next to each component, plus global tokens and reset in `src/app/globals.css`.
- Add verified portfolio content in `src/components/portfolio/data.ts`.
- Modify `src/app/layout.tsx` with the portfolio title, description, and English document language.
- Add the user-provided portrait, character sheet, and CV under `public/`.

**Checks:**
- Run `npm run lint`.
- Run `npm run build`.
- Review the diff and ensure all navigation anchors exist and no invented links are present.

### Follow-up: Align the Hero and web navigation with the approved direction

**Files:**
- Update `src/components/portfolio/hero-section.tsx` and its CSS Module to use comic display typography, the supplied character sheet, and a comic-cover composition.
- Convert `src/components/portfolio/web-navigation.tsx` and its CSS Module from a page section into a fixed corner web map with accessible links and a scroll-aware current-section marker.
- Load a comic display font in `src/app/layout.tsx` and connect it to the existing display token in `src/app/globals.css`.
- Update `src/app/page.tsx` so the web map no longer occupies a standalone section.

**Constraints:**
- Keep the exact tagline and all existing portfolio section destinations.
- Keep the map small, usable by keyboard, and responsive; it must not take up a full page section.
- Keep existing content sections unchanged.
