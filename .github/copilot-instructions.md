# GitHub Copilot Instructions for CoastOS CRM

Shared rules live in [AGENTS.md](../AGENTS.md). The hard limits are repeated here
because inline suggestions do not follow links.

## Hard Limits

- **The core stays backend-agnostic.** No provider SDK, provider type, or provider name in core code. Provider code belongs in an adapter.
- **Optional functionality belongs in an extension.** The core is limited to the modules in `SPEC.md` §3.
- **Spectre Tokens is the only source of design values.** No raw hex, `px`, or `rem`. Use `<sp-*>` components and `spectre-ui` classes before local CSS.
- **Routing, state, and bootstrap use the Spectre shell packages.** No other router or state library.
- **Contracts are public API.** Changing the adapter contract, the extension contract, or the intake endpoint needs Bradley Potts's approval.
- Never put personal data in logs, URLs, errors, fixtures, or tracked files.
- Never record external customer, vendor, or client identities.
- No AI co-author trailers.

## Conventions

- Strict TypeScript, no `any`. Tooling scripts are `.ts`.
- Do not document behavior that does not exist.
- Run `npm run check` before considering work complete.
