# Sharable Connectors (`sharablework/connectors`)

Official **Apache-2.0** data connectors for [Sharable](https://sharable.work) (`sharablework/platform`), built on [`@sharablework/connector-sdk`](https://github.com/sharablework/platform/tree/main/packages/connector-sdk).

## Included Connectors

| Package | System | Auth | Capabilities |
| --- | --- | --- | --- |
| `@sharablework/connector-salesforce` | Salesforce | OAuth 2.0 | Catalog from Describe, live SOQL queries, aggregate summaries, writes |
| `@sharablework/connector-google-sheets` | Google Sheets | OAuth 2.0 | Sheet tabs as objects with header rows as fields, reads, appends, edits |
| `@sharablework/connector-airtable` | Airtable | OAuth 2.0 + PKCE | Bases & tables from Metadata API, filtered reads, incremental changes, writes |
| `@sharablework/connector-snowflake` | Snowflake | Programmatic Access Token | Tables & views catalog, filtered live reads, aggregate push-down |
| `@sharablework/connector-supabase` | Supabase | Project URL + API/Service Key | Live Postgres tables catalog, filtered CRUD, aggregate summaries, RLS lockdown SQL |

Every connector also exports a deterministic in-process fake (`@sharablework/connector-<name>/fake`) for local development and contract testing.

## Usage

### In-process (embedded in Sharable API)

```ts
import { salesforceConnector } from '@sharablework/connector-salesforce';
import { connectorsPort } from '@sharablework/connector-sdk';
```

### Standalone HTTP service

Any connector can also be mounted as an independent HTTP microservice using `connectorRoutes` from `@sharablework/connector-sdk` and connected from Sharable via `connectRemoteConnector({ url, token })`.

## Development

Requires Node 24+ and pnpm 12+.

```sh
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build:packages
pnpm publish:packages --dry-run
```

## Publishing

Push a release tag (`git tag v0.1.0 && git push origin v0.1.0`) or run **Actions → Publish npm packages → Run workflow** to build and publish all `@sharablework/connector-*` packages to npmjs with provenance.

## License

Licensed under the **Apache License 2.0** — see [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE). Trademarks and brand assets are governed by [`TRADEMARKS.md`](TRADEMARKS.md). Contributions require agreeing to [`CLA.md`](CLA.md) (see [`CONTRIBUTING.md`](CONTRIBUTING.md)).
