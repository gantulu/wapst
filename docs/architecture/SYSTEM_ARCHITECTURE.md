# System Architecture

## 1. System context

WAPST is a mobile-only WhatsApp Business Web Client with a public static frontend and a separately operated Supabase backend. The product baseline is one business owner, one WABA, and one WhatsApp phone number. The frontend has no login, registration, or Supabase Auth.

## 2. Logical architecture

```text
Public browser
  GitHub Pages: public/
  HTML + CSS + Vanilla JavaScript ES Modules
  Mobile-only, single-column UI
  Local preview data
  Service Worker: static app-shell cache only
          |
          | Future integration only after operator-access approval
          v
Supabase Edge Functions (Deno)
  whatsapp-webhook: verification + signed event receipt/deduplication
  send-message: currently fail-closed (HTTP 503)
  conversation/contact/media APIs: not implemented
          |
          +---- PostgreSQL
          |       Initial schema migration exists locally
          |       RLS enabled; browser-role access denied by baseline
          |
          +---- Storage
          |       Private media access flow not enabled/verified
          |
          +---- Realtime
          |       Private subscriptions not enabled
          |
          v
Meta WhatsApp Cloud API
  Webhook notifications / future outbound messaging
```

## 3. Trust boundaries

- The GitHub Pages frontend is public and must be treated as an untrusted client.
- Public Supabase configuration does not grant access to private business records.
- Supabase service-role credentials and Meta credentials are server-side only.
- The Meta webhook is a server-to-server ingress protected by verification-token challenge and POST signature validation.
- Message sending is privileged and remains disabled until an operator-access model is approved.
- Private database, Storage, and Realtime data must not be exposed through unrestricted public policies.

## 4. Current versus planned capabilities

| Capability | State |
|---|---|
| Static frontend and preview UI | Implemented in repository |
| App-shell PWA caching | Implemented in repository; browser QA pending |
| Webhook GET verification | Implemented in function source; remote verification not confirmed |
| Webhook signed event receipt and raw-payload deduplication | Implemented in function source; remote operation not confirmed |
| Inbound message/status normalization | Not implemented |
| Conversation and message read APIs | Not implemented |
| Outbound message sending | Deliberately disabled |
| Private media retrieval and delivery | Not implemented |
| Authorized Realtime updates | Not implemented |
| IndexedDB offline business-data sync | Not implemented |

## 5. Deployment separation

GitHub Pages deployment is limited to static content from `public/`. Supabase migration application, Edge Function deployment, secrets, Meta configuration, and webhook subscription are independent operations. Repository source or a successful Pages workflow must not be used as evidence that these external components are live.

## 6. Governing contracts

- Product and mobile layout: `docs/product/PRD.md`, `docs/requirements/BASELINE.md`, and frontend requirements.
- Frontend structure and runtime: `docs/architecture/FRONTEND_ARCHITECTURE.md`.
- Backend responsibilities: `docs/architecture/BACKEND_ARCHITECTURE.md`.
- Current endpoint behavior: `docs/api/API_CONTRACT.md`.
- Persistence source of truth: SQL migrations, with `docs/database/DATABASE_SCHEMA.md` as the human-readable reference.
- Security design: `docs/security/SECURITY_ARCHITECTURE.md`.

When implementation and documentation disagree, record the discrepancy and resolve it through the documentation governance process; do not silently claim planned behavior is live.
