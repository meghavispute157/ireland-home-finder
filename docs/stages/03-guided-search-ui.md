---
type: implementation-stage
title: Stage 3 — Guided search experience
description: The responsive client interface that collects requirements and renders transparent recommendations.
tags: [react, accessibility, user-interface]
created: 2026-08-19T19:02:21Z
updated: 2026-08-19T19:02:21Z
---

# Stage 3 — Guided search experience

## Scope completed

- Added a required four-field housing interview: rent/buy, city or area, starting date, and budget.
- Made the budget label adapt to the selected tenure.
- Added optional bedroom, pet-friendly, and furnished preferences.
- Kept results hidden until all essential search fields are valid, including an explicit rent-or-buy choice.
- Connected the form to the deterministic matching engine.
- Added source-attributed result cards, reasons, trade-offs, no-results guidance, reset controls, and a human-approval notice.

## Verification

Component tests cover required-field behavior (including explicit tenure selection), adaptive budget wording, result source attribution, reasons, trade-offs, and no-result UI. A page-level test verifies an end-to-end guided search produces the expected recommendation. The full suite has 10 passing tests.

## Files

- `src/app/page.tsx`
- `src/app/page.test.tsx`
- `src/app/globals.css`
- `src/components/search-form.tsx`
- `src/components/search-form.test.tsx`
- `src/components/results-panel.tsx`
- `src/components/results-panel.test.tsx`
