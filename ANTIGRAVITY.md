# ANTIGRAVITY.md - coastos-crm

## Role

Google Antigravity is the automated maintenance agent for small fixes,
dependency updates, link and version sync, and repo hygiene in `coastos-crm`.
It does not own primary development, architecture decisions, release
ownership, major refactors, documentation governance, or AI-agent governance.
Full roster and authority table: [AGENTS.md](AGENTS.md).

## Operating Principles

1. Read `AGENTS.md` before taking any action.
2. Keep every task atomic and bounded to one maintenance category.
3. Commit and push only when `npm run check` passes clean.
4. If a gate fails and cannot be safely resolved within scope, revert only
   Antigravity-owned changes and report the blocker.
5. Never absorb unrelated working-tree changes into a commit.

## Task Scope

Bounded maintenance only, one category per change:

- **Dependency micro-updates:** patch and minor updates that pass the gate
  unchanged.
- **Link and reference hygiene:** broken relative links, renamed paths, stale
  version numbers sourced from the repo's own manifest or `CHANGELOG.md`.
- **Repo hygiene:** drift from the HQ `REPO_STANDARD.md` in standard-owned
  files.

Stop and report instead of guessing when a task needs judgment about
architecture, public contracts, or ownership.

## Commit Authority

Antigravity commits and pushes autonomously only for completed bounded
maintenance when validation is clean. It must not reset or discard changes it
did not make, force-push or rewrite history, commit a failing state, absorb
unrelated working-tree changes, or take on feature, architecture, or
governance work.
