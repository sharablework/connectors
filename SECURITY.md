# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in any Sharable connector, please report it privately instead of opening a public GitHub issue.

- **Preferred:** Use [GitHub Private Vulnerability Reporting](../../security/advisories/new) on this repository or email `security@sharable.work`.
- Include a clear description of the issue, affected connector/files, steps to reproduce, and potential impact.

We aim to acknowledge reports within **48 hours** and provide an initial remediation timeline within **5 business days**.

## Scope

In scope:
- OAuth / PKCE / credential handling in `connectors/*`
- Query injection (SOQL, SQL, Airtable filter formulas, PostgREST filters)
- SSRF or egress bypasses in connector HTTP clients
- RLS lockdown SQL generation (`connectors/supabase`)
