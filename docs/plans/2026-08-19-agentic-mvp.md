# Ireland Home Finder Agentic MVP Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Build and publish an open-source web MVP that collects a user’s Irish housing requirements, searches demo listings, and clearly explains ranked recommendations.

**Architecture:** A Next.js App Router application keeps the first release intentionally local and privacy-friendly. Deterministic TypeScript functions validate hard requirements and calculate rankings; a lightweight guided assistant UI turns the user’s answers into a structured `SearchCriteria` object. Listings are static, explicitly labelled demo data behind a provider module so an approved property-data integration can replace it later.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, Vitest, Testing Library, ESLint, GitHub Actions.

---

## Product rules

- The search flow must ask for tenure (rent/buy), city, availability/start date, and budget before results can be shown.
- Rental search labels budget as maximum monthly rent. Buying labels it as maximum purchase budget.
- A listing must satisfy all hard constraints to appear.
- Ranking uses deterministic matching and returns transparent reasons and trade-offs.
- The app must not claim to access live property listings; all seed data must be labelled as demo data.
- No external action, application submission, or personal-data sharing is included.

## Tasks

### Task 1: Scaffold public project and quality tooling

**Files:** Create Next.js project files; create `.github/workflows/ci.yml`, `README.md`, `LICENSE`, and `CONTRIBUTING.md`.

**Steps:**
1. Generate a TypeScript/Tailwind App Router project in `/Users/megha/ireland-home-finder`.
2. Add Vitest and Testing Library configuration.
3. Add CI to install dependencies, lint, run tests, and build.
4. Document local setup, demo-data limitation, architecture, and contribution process.

**Verify:** `npm run lint`, `npm test -- --run`, and `npm run build` succeed.

### Task 2: Implement and test the deterministic recommendation engine

**Files:** Create `src/lib/types.ts`, `src/lib/listings.ts`, `src/lib/search.ts`, `src/lib/search.test.ts`.

**Steps:**
1. Write failing tests for hard-constraint filtering, budget semantics, city normalization, and explanation generation.
2. Implement minimal listing and criteria types plus a demo listing provider.
3. Implement a pure `findSuitableHomes` function that filters then scores listings.
4. Test edge cases: case-insensitive city matching and no matches.

**Verify:** `npm test -- --run` succeeds.

### Task 3: Implement the guided search form

**Files:** Modify `src/app/page.tsx`; create `src/components/search-form.tsx` and form tests.

**Steps:**
1. Write failing UI tests showing results remain hidden until all four required fields are valid.
2. Build accessible fields for tenure, city, date, and dynamically labelled budget.
3. Validate input and submit structured search criteria to the recommendation engine.
4. Include optional bedrooms, pet-friendly, and furnished preferences.

**Verify:** form tests pass; screen-reader labels are present.

### Task 4: Implement results, explanation, and safe agent framing

**Files:** Create `src/components/result-card.tsx` and `src/components/results-panel.tsx`; modify `src/app/page.tsx`; add tests.

**Steps:**
1. Write failing component tests for source attribution, matching reasons, trade-offs, and no-results state.
2. Render ranked cards with price, availability, attributes, transparent match explanation, and source link.
3. Display a visible “demo listings” note and a human-control notice for future agent actions.
4. Add a reset-search action.

**Verify:** component tests pass and production build succeeds.

### Task 5: Review, commit, and publish

**Steps:**
1. Run lint, test, and build.
2. Obtain independent spec and quality review; resolve blocking findings.
3. Initialize Git, create a public `meghavispute157/ireland-home-finder` repository, and push `main`.
4. Verify the remote URL and GitHub Actions workflow presence.

**Verify:** clean working tree, successful local checks, and accessible GitHub repository.
