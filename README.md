# CoastOS CRM

CoastOS CRM is a standalone, open source CRM: contacts, organizations, sales
pipelines, activity history, tasks, web form intake, and user management in one
application you can host yourself.

It is built in TypeScript on the Spectre shell and design system. The core is
backend-agnostic: an adapter connects it to your infrastructure. There are no
premium editions, feature paywalls, or required cloud subscriptions.

> **Status:** No application code yet. The product scope is drafted in [SPEC.md](SPEC.md). See [ROADMAP.md](ROADMAP.md).

## Development

Requires Node `^22.13.0 || >=24.0.0`.

```bash
npm install
npm run check
```

| Script         | Purpose                                         |
| -------------- | ----------------------------------------------- |
| `typecheck`    | Strict TypeScript check                         |
| `lint`         | ESLint                                          |
| `format`       | Format with Prettier                            |
| `format:check` | Fail on unformatted files                       |
| `check:docs`   | Fail on broken relative links in Markdown       |
| `check`        | Everything above except `format`; the full gate |

Tests and a build join the gate with the first source code.

## Documentation

- [SPEC.md](SPEC.md): product scope, data model, and contracts
- [ROADMAP.md](ROADMAP.md) · [TODO.md](TODO.md) · [CHANGELOG.md](CHANGELOG.md)
- [CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md)
- [AGENTS.md](AGENTS.md): rules for every AI agent working here

## Ownership

CoastOS CRM is owned by Coast Digital Group and developed by PHCDevworks.

## License

[MIT](LICENSE)
