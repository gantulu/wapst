# WAPST

WhatsApp Business Web Client.

## Required engineering roles
- [Frontend: Senior Vanilla Frontend Engineer & PWA Architect](docs/AI_ROLE.md)
- [Backend: Senior Backend Engineer](docs/AI_ROLE_BACKEND.md)

## Stack
- Frontend: HTML5, CSS3, Vanilla JavaScript ES Modules, PWA.
- Backend: Supabase PostgreSQL, Edge Functions (Deno + TypeScript), Storage, Realtime.
- Messaging: official Meta WhatsApp Cloud API and Webhooks.
- Hosting: GitHub Pages from `main` using GitHub Actions.

## Start here
1. [Product brief](docs/product/PRD.md)
2. [Locked baseline](docs/requirements/BASELINE.md)
3. [Responsive specification](docs/requirements/RESPONSIVE_DESIGN_SPECIFICATION.md)
4. [System architecture](docs/architecture/SYSTEM_ARCHITECTURE.md)
5. [API contract](docs/api/API_CONTRACT.md)
6. [Roadmap and delivery status](docs/implementation/ROADMAP.md)
7. [Release blockers](docs/implementation/RELEASE_BLOCKERS.md)

## Local development
Run a static server from the repository root, e.g. `python -m http.server 8080`. Open `http://localhost:8080`. Service Workers require localhost or HTTPS.

## Security boundary
The website is public and has no login, registration, or Supabase Auth. This does **not** make private business data or message-sending operations public. Application tables are RLS-enabled and direct `anon`/`authenticated` access is revoked. Sensitive operations remain disabled until an operator-access policy is approved and configured.

Never commit Meta credentials, Supabase secret/service-role keys, or production secrets. Do not put privileged credentials in frontend assets.

## Delivery state
This commit provides the frontend shell, PWA foundation, database migration source, webhook receiver foundation, docs, tests, and GitHub Pages workflow. Live Supabase, Meta credentials, operator authorization, webhook subscription, and production messaging still require environment-specific setup and verification. See [release blockers](docs/implementation/RELEASE_BLOCKERS.md).
