# Backend Architecture

## 1. Runtime and trust boundaries

- Supabase PostgreSQL is the intended durable data store.
- Supabase Edge Functions run server-side on Deno.
- The public frontend has no login, registration, or Supabase Auth session.
- The browser is an untrusted public client. A public URL or publishable key is not operator authentication.
- Meta access tokens, app secrets, verification tokens, and the Supabase service-role key remain server-side.
- The migration file is the repository source for the initial schema; its presence does not prove that it has been applied to a remote project.

## 2. Current components

| Component | Current responsibility | Status |
|---|---|---|
| PostgreSQL migration | Defines the initial application tables and RLS/grant baseline | SQL source exists; remote application not verified |
| `whatsapp-webhook` Edge Function | Meta GET verification and signed POST event receipt/deduplication | Implemented in repository; remote deployment/configuration not verified |
| `send-message` Edge Function | Rejects sending until an operator access policy is approved | Implemented as fail-closed guard |
| Other conversation/contact/media/template functions | No active implementation contract | Not implemented |
| Storage private media access | Intended private media boundary | Policies/access flow not enabled or verified |
| Realtime private data | Intended authorized update channel | Not enabled pending authorization design |

## 3. Webhook receiver

The current `whatsapp-webhook` function:

1. Handles `OPTIONS` preflight.
2. Handles GET verification by checking `hub.mode=subscribe`, the configured `WHATSAPP_VERIFY_TOKEN`, and the supplied challenge.
3. Handles POST by reading the request body as text.
4. Rejects a body when JavaScript string length exceeds 1,000,000.
5. Validates `X-Hub-Signature-256` using HMAC-SHA256 over the exact raw body and `WHATSAPP_APP_SECRET`.
6. Parses JSON only after signature validation.
7. Computes SHA-256 over the raw body and upserts the payload into `webhook_events` using `event_key` with duplicate suppression.
8. Returns a receipt acknowledgement after successful persistence.

This is a receipt/deduplication foundation. It does not currently normalize inbound messages or status notifications into contacts, conversations, and messages; it does not perform Realtime fan-out.

## 4. Outbound messaging gate

The current `send-message` function handles OPTIONS, rejects non-POST methods, and returns HTTP 503 with `OPERATOR_ACCESS_POLICY_NOT_CONFIGURED` for every POST. It does not parse or send a message.

This fail-closed behavior is intentional. Do not add a shared secret to frontend assets, treat a publishable key as operator authentication, or remove the guard until a separate operator access model is explicitly approved and documented.

## 5. Database, Storage, and Realtime boundaries

- The initial migration defines `app_settings`, `contacts`, `conversations`, `messages`, `message_templates`, `webhook_events`, and `media_files`.
- RLS is enabled for application tables; direct browser-role access is not granted by the initial migration.
- Edge Functions use server-side credentials for privileged operations.
- Private Storage access and private Realtime subscriptions remain future work until authorization rules are approved and tested.
- Detailed columns, constraints, grants, and policies belong in `docs/database/DATABASE_SCHEMA.md` and `docs/security/SECURITY_ARCHITECTURE.md`; the migration SQL remains the implementation source of truth.

## 6. Deployment boundary

GitHub Pages publishes static frontend assets only. Supabase database migrations, Edge Function deployments, server-side secrets, Meta app configuration, and webhook subscriptions are separate operational activities. A successful Pages workflow does not establish that any Supabase or Meta component is deployed or configured.

## 7. Implementation status

Do not describe planned functions, normalized message processing, outbound sending, private media access, or Realtime authorization as implemented until repository and environment evidence verifies them.
