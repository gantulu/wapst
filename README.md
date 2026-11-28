# WAPST

WhatsApp Business Web Client.

## Required engineering roles
- Frontend: Senior Vanilla Frontend Engineer & PWA Architect — docs/AI_ROLE.md
- Backend: Senior Backend Engineer — docs/AI_ROLE_BACKEND.md

## Stack
- Frontend: HTML5, CSS3, Vanilla JavaScript ES Modules, PWA.
- Backend: Supabase PostgreSQL, Edge Functions (Deno + TypeScript), Storage, Realtime.
- Messaging: official Meta WhatsApp Cloud API and Webhooks.
- Hosting: GitHub Pages workflow artifact sourced exclusively from public/.

## Start here
1. Product brief — docs/product/PRD.md
2. Locked baseline — docs/requirements/BASELINE.md
3. Responsive specification — docs/requirements/RESPONSIVE_DESIGN_SPECIFICATION.md
4. System architecture — docs/architecture/SYSTEM_ARCHITECTURE.md
5. API contract — docs/api/API_CONTRACT.md
6. Roadmap and delivery status — docs/implementation/ROADMAP.md
7. Release blockers — docs/implementation/RELEASE_BLOCKERS.md

## Local development
Run a static server against the deployment directory: python -m http.server 8080 --directory public. Open http://localhost:8080. Service Workers require localhost or HTTPS.

## Security boundary
The website is public and has no login, registration, or Supabase Auth. This does not make private business data or message-sending operations public. Application tables are RLS-enabled and direct anon/authenticated access is revoked. Sensitive operations remain disabled until an operator-access policy is approved and configured.

Never commit Meta credentials, Supabase secret/service-role keys, or production secrets. Do not put privileged credentials in frontend assets.

## Deployment source requirement
The Pages workflow uploads only public/. GitHub Pages must use the GitHub Actions publishing source to consume this isolated artifact. The last user-confirmed repository setting was Deploy from a branch, main, /(root); this setting is not changed by repository commits. Until the publishing source is switched to GitHub Actions in repository Settings, deployment isolation is not considered live-verified.

## Delivery state
The repository contains the frontend shell, PWA foundation, database migration source, webhook receiver foundation, docs, tests, and GitHub Pages workflow. Live Supabase, Meta credentials, operator authorization, webhook subscription, and production messaging still require environment-specific setup and verification. See docs/implementation/RELEASE_BLOCKERS.md.
