# WAPST

WhatsApp Business Web Client.

## AI Engineering Roles — Required Reading

This repository uses two complementary engineering roles:

1. **Frontend:** [Senior Vanilla Frontend Engineer & PWA Architect](docs/AI_ROLE.md)
2. **Backend:** [Senior Backend Engineer](docs/AI_ROLE_BACKEND.md)

Before performing any repository audit, analysis, planning, implementation, testing, or deployment-related work, AI agents and contributors must read both role documents and follow their responsibilities and boundaries.

## Shared Engineering Rules

- The shared PRD and approved requirements are authoritative.
- Frontend and backend must coordinate through documented system and API contracts.
- The frontend must not call Meta Graph API directly.
- Meta credentials and administrative Supabase secrets must remain server-side.
- Do not introduce unapproved frameworks, dependencies, endpoints, schemas, or architecture changes.
- Preserve approved decisions and document proposed changes before implementation.
- Repository, database, Supabase, secrets, and deployment changes require explicit user authorization.
- Audit and recommendation tasks are read-only unless implementation is explicitly authorized.

## Project Architecture

- Frontend: HTML5, CSS3, Vanilla JavaScript (ES Modules), PWA.
- Backend: Supabase PostgreSQL, Edge Functions (Deno + TypeScript), Storage, Realtime.
- WhatsApp integration: official Meta WhatsApp Cloud API and Webhooks.
- Hosting: GitHub Pages with the approved GitHub Actions deployment workflow.

Read the role documents and the current PRD/requirements before changing any part of this architecture.
