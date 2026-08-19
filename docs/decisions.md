---
type: architecture-decision-log
title: Ireland Home Finder Decisions
description: Concise record of product and technical decisions, including their rationale.
tags: [architecture, decisions, agentic-system]
created: 2026-08-19T18:57:28Z
updated: 2026-08-19T18:57:28Z
---

# Decision log

| ID | Decision | Rationale | Status |
|---|---|---|---|
| ADR-001 | Use Next.js + TypeScript for the public MVP. | Easy browser deployment, contribution, and strong type safety. | Accepted |
| ADR-002 | Use fictional demo listings in the first public release. | Avoids unauthorized scraping and makes data limitations explicit. | Accepted |
| ADR-003 | Keep hard constraints deterministic. | Budget, availability, tenure, and geography must be testable and never hallucinated. | Accepted |
| ADR-004 | Limit the agent to guidance and explanations. | Prevents unapproved applications, messages, offers, or disclosure of personal data. | Accepted |
| ADR-005 | Publish implementation-stage documents in the repository. | Preserves future reference for users and contributors. | Accepted |
