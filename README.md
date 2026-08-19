# Ireland Home Finder

An open-source, agent-assisted home-search experience for Ireland. It helps people express their needs in plain language through a guided conversation, then returns transparent, deterministic recommendations.

> **Status:** MVP — the included homes are fictional demo listings. This project does not access live property inventory.

## What it does

- Collects the required search criteria before showing results: rent/buy, city, starting date, and budget.
- Uses the right budget meaning for each search: maximum **monthly rent** for rentals and maximum **purchase budget** for purchases.
- Supports optional bedroom, pet-friendly, and furnished preferences.
- Filters hard requirements with TypeScript code, ranks matching homes, and explains matches and compromises.
- Shows original source attribution for every result.

## Why agent-assisted?

The MVP has a guided “search agent” experience, but intentionally makes no external decisions or submissions. Future integrations can add approved listing providers, commute tools, saved searches, and notifications through the provider boundary in `src/lib/listings.ts`.

The language model should orchestrate the conversation and explain results; deterministic code remains responsible for filtering budgets, availability, and other hard constraints.

## Run locally

Requirements: Git and Node.js 22 or later.

Clone the repository, install its exact dependencies, and start the development server:

```bash
git clone https://github.com/meghavispute157/ireland-home-finder.git
cd ireland-home-finder
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

> You only need to clone the repository to run or modify the project on your own computer. Once a public deployment is configured, visitors will be able to use the app directly in a browser without cloning anything.

## Quality checks

```bash
npm run lint
npm test -- --run
npm run build
```

## Architecture

```text
Browser UI (Next.js + React)
  → guided questionnaire
  → deterministic recommendation engine
  → fictional demo listing provider
```

- `src/components/` contains the accessible interview and recommendation UI.
- `src/lib/search.ts` applies the hard filters (housing type, city, start date, and budget) and produces transparent reasons/trade-offs.
- `src/lib/listings.ts` is the demo provider boundary to replace with a permitted live data integration later.
- `docs/` records the product scope, decisions, each completed implementation stage, verification evidence, and publication history.

## Data and safety policy

- Do not scrape or republish listing data unless the provider explicitly permits it.
- Add real data only through licensed APIs or approved partner feeds.
- Never send viewing messages, submit rental applications, share personal data, or place offers without an explicit user confirmation step.
- Demo data is fictional and must not be treated as real availability.

## Roadmap

1. Replace demo data with an approved listing provider adapter.
2. Add map and commute-time tools.
3. Add saved searches and opt-in notifications.
4. Add conversational LLM orchestration with citation and confirmation gates.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). This repository is released under the [MIT License](./LICENSE).
