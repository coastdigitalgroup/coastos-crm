# CoastOS CRM Todo

Open work only. Completed items are removed and recorded in
[CHANGELOG.md](CHANGELOG.md) and [ROADMAP.md](ROADMAP.md).

## Needs Bradley Potts

- **Approve `SPEC.md` and answer its open decisions (§9).** Blocks Phase 1.
- **Register the npm scope.** `@coastos` is proposed. Blocks publishing only.

## Phase 1: App and Contract

- **P0 Scaffold the app.** Use the current `@phcdevworks/spectre-init`
  `shell-app` template. Keep this repo's existing docs and standard-owned files.
  Acceptance: the app builds, `spectre.manifest.json` validates, and
  `npm run check` also covers tests, tokens, the manifest, and the build.
- **P0 Core types and validation.** Implement `SPEC.md` §4 with no provider
  imports. Acceptance: unit tests cover each validation rule, and a check fails
  the gate if core code imports a provider SDK.
- **P0 Adapter contract.** Write the `SPEC.md` §6 ports as TypeScript
  interfaces. Acceptance: Bradley Potts approves the contract.
- **P0 Conformance suite and in-memory adapter.** Acceptance: the suite tests
  all six guarantees in `SPEC.md` §6, and the in-memory adapter passes it.
