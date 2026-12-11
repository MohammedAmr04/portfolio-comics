# Next.js Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Scaffold the portfolio as a Next.js App Router project and install only the dependencies required by the approved visual direction and accessibility constraints.

**Architecture:** Next.js renders the portfolio with TypeScript and the App Router. Tailwind provides the visual token foundation; Motion handles purposeful, reduced-motion-aware transitions. WordPress integration remains deferred until its API and content contract are approved.

**Tech Stack:** Next.js 16, React 19, TypeScript, ESLint, Tailwind CSS 4, Motion for React, `clsx`, and `tailwind-merge`.

**Spec:** `AGENTS.md`, `docs/04-engineering/headless-wordpress-nextjs.md`, `docs/05-planning/implementation-roadmap.md`, and the approved discovery/design documents.

## Global Constraints

- Preserve the exact tagline: `Curious soul who loves trying weird and new things.`
- Do not invent portfolio facts, assets, URLs, or content.
- Keep Cairo, comic-book language, and the character direction as the visual foundation.
- Keep keyboard access, reduced motion, readable contrast, and responsive behavior as requirements.
- Memory Archive remains excluded.
- Do not add WordPress, analytics, form-delivery, or CMS-specific packages before their pending decisions are resolved.

## Review Focus

- Existing documentation must remain intact while the app scaffold is added.
- The generated app must start and build with the installed Node version.
- Motion must remain optional and removable for reduced-motion users.
- Tailwind setup must support the documented token layer without inventing final token values.
- Git must show the new app files clearly before any commit or push.

### Task 1: Scaffold the Next.js foundation

**Files:**
- Create: Next.js App Router scaffold in the repository root.
- Preserve: `README.md`, `AGENTS.md`, `assets/`, and `docs/`.

- [ ] Generate the app with TypeScript, ESLint, Tailwind, App Router, `src/`, and the `@/*` alias.
- [ ] Install `motion`, `clsx`, and `tailwind-merge`.
- [ ] Run lint and production build.
- [ ] Confirm `npm run dev` can start the app.
- [ ] Inspect `package.json` and `git status` for the final dependency and file set.

### Task 2: Record the foundation decision

**Files:**
- Modify: `docs/04-engineering/headless-wordpress-nextjs.md` only if the implementation changes the approved proposal.
- Modify: `README.md` only if the project setup needs a concise developer command section.

- [ ] Keep WordPress and other pending integrations documented as pending.
- [ ] Do not commit until the generated app passes lint and build.
