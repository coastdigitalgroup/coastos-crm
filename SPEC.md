# CoastOS CRM Product Specification

Status: **Draft v0.1 (2026-12-24). Nothing here is implemented yet.**\
Owner: Bradley Potts, Coast Digital Group (final authority)

Items marked **Decision needed** are not settled. Do not pick an answer for
them in code; see [AGENTS.md](AGENTS.md) "Escalate Instead of Deciding."

## 1. Purpose

CoastOS CRM is a standalone, open source CRM that a small organization can host
itself. It gives a team one place to:

1. **Track** people and organizations, with a history of every interaction.
2. **Sell** through simple, configurable pipelines.
3. **Capture** inquiries from public web forms and turn them into records.
4. **Follow up** with owned, dated tasks so nothing goes unanswered.

### Principles

- One application codebase across every deployment model.
- The core is backend-agnostic. Infrastructure lives in adapters (§6).
- Optional business functionality lives in extensions (§7).
- No premium edition, feature paywall, or mandatory cloud subscription.

### Non-goals

- Newsletters, bulk email, campaigns, or marketing automation
- Page, email, or website builders
- Invoicing, billing, accounting, or time tracking in the core
- Third-party data enrichment
- A login or portal for contacts

## 2. Users and Roles

| Role                     | Can                                                                                 |
| ------------------------ | ----------------------------------------------------------------------------------- |
| Admin                    | Everything Staff can, plus manage users, roles, pipelines, forms, tags, and exports |
| Staff                    | View and edit CRM records, triage submissions, and own tasks                        |
| Public (unauthenticated) | Submit a published form, and nothing else                                           |

In v1 every signed-in user with a role sees every record. An account with no
role can read and write nothing. The first Admin is created by a setup step
that needs direct access to the deployment, never by open registration.

## 3. Modules

### 3.1 Contacts and Organizations

- **Contact:** name, emails, phones, optional organization, title, owner, tags,
  source (`manual`, `form`, `import`), stage (`lead`, `active`, `past`), and a
  separate `doNotContact` flag.
- **Organization:** name, kind (`business`, `individual`), website, owner, tags.
- A contact can exist without an organization.
- An email address belongs to at most one contact.
- `doNotContact` is shown prominently, and any future outbound feature must
  respect it.

### 3.2 Pipelines and Deals

- A **pipeline** is an ordered list of open stages. A deal ends as `won` or
  `lost`.
- A **deal** has a title, pipeline, stage, owner, optional value, optional
  expected close date, and at least one linked contact or organization.
- Each stage change is recorded on the timeline.
- A stage that still holds deals cannot be removed until they are moved.

### 3.3 Activity Timeline

Contacts, organizations, and deals each have one chronological timeline of
notes, stage changes, converted submissions, and completed tasks. System entries
cannot be edited.

### 3.4 Tasks

A task has a title, due date, owner, an optional linked record, and a status of
`open` or `done`.

### 3.5 Forms and Submissions

- A **form** has a stable slug, name, field schema, allowed origins, and a
  status of `draft`, `published`, or `retired`. Only published forms accept
  submissions.
- **Endpoint:** `POST /api/intake/:formSlug` with a JSON body. It returns
  `201 { "ok": true, "id": "..." }` on success and
  `422 { "ok": false, "errors": [...] }` on validation failure. Errors carry
  field names and codes, never submitted values.
- **Anti-abuse:** honeypot field, per-client rate limit, payload size cap, and
  the form's allowed origins.
- **Inbox:** submissions move from `new` to `reviewed`, then to `converted`,
  `spam`, or `archived`.
- **Convert:** creates a contact or attaches to the contact that already has the
  submitted email, and adds a timeline entry.

### 3.6 Search, Import, and Export

- Search contacts and organizations by name, email, and tag. Filter by owner,
  stage, and tag.
- CSV import with a preview and duplicate detection.
- CSV export, Admin only.

## 4. Data Model (sketch)

```text
User          id, email, name, role(admin|staff), active
Contact       id, firstName, lastName, emails[], phones[], organizationId?,
              title, ownerId, tags[], source, stage, doNotContact
Organization  id, name, kind, website, ownerId, tags[]
Pipeline      id, name, stages[{ id, name, order }]
Deal          id, title, pipelineId, stageId, status(open|won|lost), ownerId,
              contactIds[], organizationId?, value?, expectedCloseAt?
Activity      id, subjectType, subjectId, kind, body, actorId?, refId?
Task          id, title, dueAt, ownerId, subjectType?, subjectId?, status
Form          id, slug(unique), name, schema, allowedOrigins[], status
Submission    id, formId, payload, status, contactId?, receivedAt, reviewedBy?
```

Every record also carries `createdAt`, `updatedAt`, and `schemaVersion`. Money
is integer minor units with an ISO currency code, never a float.

## 5. Architecture

```text
Spectre shell SPA  ->  core (domain rules, contracts)  ->  adapter  ->  provider
                             ^
                         extensions
```

- **Frontend:** the `@phcdevworks/spectre-init` `shell-app` starter, with
  Spectre shell, router, signals, components, UI, and tokens.
- **Core:** record types, validation, and business rules. It imports no
  provider SDK.
- **Language:** strict TypeScript throughout.
- **First adapter:** Firebase. PostgreSQL with Docker is the planned
  self-hosted option.

## 6. Adapter Contract (draft)

An adapter implements these ports. The TypeScript interfaces are the next
deliverable; this section fixes what they must guarantee.

| Port       | Responsibility                                                                      |
| ---------- | ----------------------------------------------------------------------------------- |
| `auth`     | Sign in, sign out, current user and role, session changes, role assignment          |
| `records`  | Read, create, update, delete, and query each record type, with cursor pagination    |
| `commands` | Multi-record operations that must succeed or fail together                          |
| `search`   | The searches in §3.6                                                                |
| `intake`   | The public endpoint in §3.5, including rate limiting                                |
| `setup`    | Create the first Admin, apply schema changes, report the supported contract version |

Every adapter must guarantee:

1. **Access is denied by default** and enforced on the server or by the
   database, never only in the browser.
2. **Email uniqueness holds under concurrent writes.**
3. **Commands are atomic.** Converting a submission, moving a deal, and deleting
   a contact never leave partial results.
4. **Updates detect conflicts** instead of silently overwriting newer data.
5. **Errors are typed and free of personal data:** `not-found`, `conflict`,
   `forbidden`, `invalid`, `unavailable`.
6. **Core validation is applied to every write** on the trusted side.

A shared conformance test suite, published with the contract, checks these
guarantees. An adapter is supported only when it passes that suite.

**Decision needed:** where the contract ships. Recommendation: a small package
published from this repository, so adapters do not depend on the whole
application.

## 7. Extension Contract (outline)

Extensions may register routes, navigation items, record panels, and their own
record types, stored through the same adapter. They may not change core records,
bypass access rules, or import a provider SDK. The full contract is written when
the first extension is scheduled, not before.

## 8. Data Handling and Privacy

These are requirements, not defaults:

- Field values from contacts or submissions never appear in logs, error
  messages, URLs, analytics, or alerts. Use IDs and counts.
- Tracked files never contain real personal data. Use `example.com` addresses
  and `555-01xx` numbers.
- The intake endpoint is the only unauthenticated write surface.
- Rate limiting stores a salted hash of a client address, never the raw value.
- Deleting a contact also deletes the payloads of its submissions.
- There is no telemetry.

## 9. Open Decisions

| Decision needed        | Recommendation                                                        |
| ---------------------- | --------------------------------------------------------------------- |
| Submission retention   | Configurable, with a default for `spam` and `archived` to be chosen   |
| Sign-in methods for v1 | Email link plus one single sign-on provider, both through the adapter |
| Contract package       | Publish from this repository (§6)                                     |
| npm scope              | `@coastos`, once the scope is registered                              |

## 10. Phases

| Phase               | Scope                                                                                                        | Exit criteria                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| 0. Foundation docs  | Repo standard, spec, validation gate                                                                         | Spec approved; `npm run check` passes                   |
| 1. App and contract | `shell-app` scaffold, core types and validation, adapter contract, conformance suite, in-memory test adapter | The app runs against the in-memory adapter              |
| 2. CRM core         | Sign-in, contacts, organizations, timeline, tasks, search                                                    | Staff manage records end to end on the Firebase adapter |
| 3. Sales            | Pipelines and deals                                                                                          | A deal moves from first stage to won or lost            |
| 4. Intake           | Forms, endpoint, inbox, convert                                                                              | A public form submission becomes a contact              |
| 5. First release    | Import, export, install guide, security review                                                               | A new user can install and run it from the docs         |
