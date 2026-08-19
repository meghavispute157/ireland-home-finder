---
type: implementation-stage
title: Stage 2 — Deterministic recommendation engine
description: The pure, test-covered matching engine for fictional Irish home listings.
tags: [recommendation-engine, typescript, testing]
created: 2026-08-19T19:02:21Z
updated: 2026-08-19T19:02:21Z
---

# Stage 2 — Deterministic recommendation engine

## Scope completed

- Added typed models for tenure, search criteria, listings, and recommendations.
- Added seven fictional homes across Dublin, Cork, Galway, and Limerick.
- Implemented `findSuitableHomes` as a pure TypeScript function.
- Enforced hard filters for tenure, normalized city, availability date, and applicable budget.
- Added deterministic scoring with user-visible reasons and trade-offs for optional preferences.

## Verification

The engine tests cover city normalization, rent-versus-buy budget semantics, no-results behavior, reason generation, ranking order, and optional-preference trade-offs. They are part of the verified 9-test suite.

## Deliberate behavior

Bedrooms, pets, and furnished status are soft preferences in this MVP: they affect ranking and are surfaced as trade-offs instead of silently removing otherwise affordable homes. This behavior can be changed later if the product adopts a must-have / nice-to-have preference control.

## Files

- `src/lib/types.ts`
- `src/lib/listings.ts`
- `src/lib/search.ts`
- `src/lib/search.test.ts`
