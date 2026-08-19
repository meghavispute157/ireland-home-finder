---
type: implementation-stage
title: Stage 1 — Application foundation
description: Scaffold, quality tooling, documentation, and visual foundation for the public MVP.
tags: [nextjs, testing, github-actions, foundation]
created: 2026-08-19T18:57:28Z
updated: 2026-08-19T18:57:28Z
---

# Stage 1 — Application foundation

## Scope completed

- Generated a Next.js App Router application using TypeScript and Tailwind CSS.
- Added Vitest, Testing Library, a browser-like test environment, and `npm test`.
- Added a GitHub Actions CI workflow for linting, tests, and production builds.
- Added public-repository materials: README, MIT license, and contribution guidance.
- Added an accessible responsive visual foundation and project metadata.
- Created initial red tests for the guided questionnaire and transparent-results interface.

## Verification evidence

The initial review correctly found the component tests unfinished at that moment. The issue was resolved before the core MVP was complete: its initial full suite passed **9 tests**, lint passed, and the production build completed successfully. The test suite covered the core recommendation engine, guided questionnaire, transparent result cards, and the page-level search flow.

## Known limitation

The deterministic listing engine and page-level integration are the next stages; until they land, the UI components are not wired into the app route.

## Files of interest

- `src/app/globals.css` — visual design system
- `src/components/search-form.tsx` — required guided interview
- `src/components/results-panel.tsx` — source-attributed explanation UI
- `vitest.config.mts` and `src/test/setup.ts` — test configuration
- `.github/workflows/ci.yml` — CI pipeline
