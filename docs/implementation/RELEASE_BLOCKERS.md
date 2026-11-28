# Release Blockers and Acceptance Gates

## Critical: operator access model
The product has no login and no Supabase Auth, while conversations and message sending are private/privileged. A public static frontend cannot safely hold a shared operator secret. Until an approved operator-access mechanism exists:
- no private conversation endpoint is exposed;
- send-message returns 503 and fails closed;
- private Realtime and Storage access remain disabled.

Do not solve this by placing a key in JavaScript.

## External setup not performed
- Supabase project configuration and migration application.
- Supabase Edge Function deployment.
- Supabase server-side secrets.
- Meta app/WABA/phone number configuration.
- Meta webhook subscription and live callback verification.
- Graph API version selection and test-number validation.
- GitHub Pages Settings source verification.
- Successful Pages workflow run and deployed URL verification.

## Production messaging acceptance
1. Operator access policy approved and threat-modelled.
2. API contract finalized for every frontend operation.
3. Migration applied in staging and RLS tests pass.
4. Webhook receives, deduplicates, normalizes and persists inbound messages/statuses.
5. Outbound send passes authorization, idempotency and Meta test-number tests.
6. Private media and Realtime policies pass.
7. Frontend connected to real APIs; no demo data in production mode.
8. End-to-end and abuse-case tests pass.
9. Pages deployment and production backend health verified.
