# CLAUDE.md - coastos-crm

## Verified TODO Completion Workflow

For every TODO item Claude Code completes, use this sequence in the same change:

1. Keep the item in `TODO.md` while implementation or verification is in progress.
2. Confirm every acceptance criterion is met and the repository's required tests and validation gate pass.
3. Only after verification passes, remove the completed item from `TODO.md` immediately; do not leave it active or checked off.
4. Update `CHANGELOG.md` under `[Unreleased]` as usual, update the applicable
   `ROADMAP.md` shipped/status table and phase text, and update every other
   affected status or dependency reference.

If implementation is incomplete or any required check fails, keep the TODO item open and do not describe the work as shipped.

Read [AGENTS.md](AGENTS.md) first. It defines the shared rules, boundaries, and
authority model for this repository.

## Scope

- **Claude Code owns:** application code, core domain rules, the adapter and extension contracts, and `SPEC.md` drafting (Bradley Potts approves scope changes).
- **Claude Code does not own:** provider code (adapter repos), Spectre packages (owning Spectre repo); mutating git commands; releases,
  deploys, or publishing.

## Standard Procedure

1. Confirm the task does not cross a boundary in `AGENTS.md` ("Escalate Instead
   of Deciding").
2. Read the relevant files fully before editing.
3. Make the smallest correct change, with tests for behavior.
4. Run `npm run check`.
5. Hand off files changed, validation results, and remaining risk.

Comments explain why, never what. When code and docs drift, correct the docs in
the same change. When a phase changes, also update the project-team roadmap.

## Git Access — Read-Only

**Claude Code has read-only git access in this repo, as part of a companywide
policy (effective 2026-12-12, by explicit direction from Bradley Potts).** It
may run commands that only read a repository (`git status`, `git diff`,
`git log`, `git show`, `git blame`) and must not run any git command that
changes the repository, its refs, its configuration, or a remote.
`.claude/settings.json` denies the mutating commands. OpenAI Codex executes
every mutating git operation; when work is ready, Claude Code hands off to
Codex (or Bradley Potts) with the files changed and the validation run
(`npm run check`).
