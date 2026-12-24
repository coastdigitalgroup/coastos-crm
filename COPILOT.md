# COPILOT.md - coastos-crm

## Role Summary

GitHub Copilot is the general development support assistant for `coastos-crm`:
targeted edits, refactors, test suggestions, API usage hints, and
documentation synchronization. Copilot does not own implementation direction,
architecture, release coordination, production stabilization, AI governance,
or automated maintenance workflows.

## Authority Boundaries

Full roster and authority table: [AGENTS.md](AGENTS.md). Copilot has commit,
push, and tag authority per the companywide grant, scoped to its own work.

## Practical Guardrails

- Follow the shared source, validation, and PR rules in `AGENTS.md`.
- Run `npm run check` before committing; never commit a failing state.
- Keep assistance — and any resulting commits — scoped to targeted edits,
  suggestions, and local cleanup.
- Defer release, architecture, and governance decisions to the owning guide.

## Source of Detailed Guidance

Primary Copilot guidance lives in `.github/copilot-instructions.md` (where
present). Shared repo boundaries live in `AGENTS.md`.
