---
type: product-brief
title: Stage 0 — Product and safety scope
description: The original user needs and boundaries for the Ireland Home Finder MVP.
tags: [requirements, agentic-system, safety]
created: 2026-08-19T18:57:28Z
updated: 2026-08-19T18:57:28Z
---

# Stage 0 — Product and safety scope

## Goal

Build a public, open-source application that helps people find suitable homes in Ireland.

## Required search interview

Before results are shown, the application must ask for:

1. Whether the person wants to **rent** or **buy**.
2. Their preferred **city or area in Ireland**.
3. Their **starting date** (move-in or purchase target).
4. Their budget: maximum **monthly rent** for rentals or maximum **purchase budget** for buying.

Optional preferences in the MVP: minimum bedrooms, pet-friendly, and furnished.

## Agentic behavior

The system assists with clarification, structured criteria, transparent explanations, and later approved tool integrations. Hard constraints are deterministic code rather than LLM judgment.

## Safety and data boundaries

- Demo listings are fictional and clearly labelled.
- The MVP does not scrape, republish, or claim access to live property data.
- Future listing data must come from a licensed API or approved provider feed.
- No viewing request, application, offer, data sharing, or other external action occurs without an explicit user confirmation gate.
