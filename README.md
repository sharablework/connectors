<div align="center">
  <a href="https://sharable.work/integrations">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/sharablework/.github/main/assets/sharable-lockup-dark.svg"/>
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/sharablework/.github/main/assets/sharable-lockup-light.svg"/>
      <img alt="Sharable Connectors" src="https://raw.githubusercontent.com/sharablework/.github/main/assets/sharable-lockup-light.svg" width="260"/>
    </picture>
  </a>

  <h3>Sharable Official Connectors</h3>
  <p>
    Apache-2.0 data connectors for <a href="https://sharable.work"><strong>Sharable</strong></a> (<code>sharablework/platform</code>), built on <code>@sharablework/connector-sdk</code> with live sync, governed writes, and deterministic local fakes.
  </p>

  <p>
    <a href="./LICENSE"><img alt="License: Apache-2.0" src="https://img.shields.io/badge/License-Apache_2.0-22d98a?style=for-the-badge&logoColor=280f32"/></a>
    <a href="https://sharable.work/integrations"><img alt="Integrations" src="https://img.shields.io/badge/Integrations-2ccdf5?style=for-the-badge&logoColor=280f32"/></a>
    <a href="https://github.com/sharablework/connectors/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22"><img alt="Good First Issues" src="https://img.shields.io/badge/Good_First_Issues-a8329b?style=for-the-badge&logoColor=white"/></a>
    <a href="https://github.com/sharablework/connectors/discussions"><img alt="Discussions" src="https://img.shields.io/badge/Discussions-ffc45e?style=for-the-badge&logoColor=280f32"/></a>
  </p>
</div>

---

## Included Connectors

| Package | System | Auth | Capabilities |
| :--- | :--- | :--- | :--- |
| `@sharablework/connector-salesforce` | **Salesforce** | OAuth 2.0 | Catalog from Describe, live SOQL queries, aggregate summaries, writes |
| `@sharablework/connector-google-sheets` | **Google Sheets** | OAuth 2.0 | Sheet tabs as objects with header rows as fields, reads, appends, edits |
| `@sharablework/connector-airtable` | **Airtable** | OAuth 2.0 + PKCE | Bases & tables from Metadata API, filtered reads, incremental changes, writes |
| `@sharablework/connector-snowflake` | **Snowflake** | Programmatic Access Token | Tables & views catalog, filtered live reads, aggregate push-down |
| `@sharablework/connector-supabase` | **Supabase** | Project URL + API/Service Key | Live Postgres tables catalog, filtered CRUD, aggregate summaries, RLS lockdown SQL |

Every connector also exports a deterministic in-process fake (`@sharablework/connector-<name>/fake`) for offline development and contract testing.

---

## Build a new connector in an afternoon

Want to contribute an official Apache-2.0 connector? We have open **`good first issue`** specs ready to claim for:

- **Stripe** (customers, invoices, subscriptions & payments)
- **Shopify** (orders, products, inventory & customers)
- **HubSpot** (contacts, companies, deals & tickets)
- **Notion** (databases, pages & properties)
- **Linear** (issues, projects, teams & cycles)

Browse [open connector requests](https://github.com/sharablework/connectors/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or propose your own! Every connector uses the typed contract + test kit in [`@sharablework/connector-sdk`](https://github.com/sharablework/platform/tree/main/packages/connector-sdk).

---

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

Push a release tag (`git tag v0.1.0 && git push origin v0.1.0`) or run **Actions -> Publish npm packages -> Run workflow** to build and publish all `@sharablework/connector-*` packages to npmjs with provenance.

## License

Licensed under the **Apache License 2.0** - see [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE). Trademarks and brand assets are governed by [`TRADEMARKS.md`](TRADEMARKS.md). Contributions require agreeing to [`CLA.md`](CLA.md) (see [`CONTRIBUTING.md`](CONTRIBUTING.md)).
