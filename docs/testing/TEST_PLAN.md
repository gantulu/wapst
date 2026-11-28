# Test Plan

## Automated repository checks
- Manifest parses as JSON.
- Frontend JS passes Node syntax checks.
- Service Worker precache paths exist.
- Migration enables RLS and revokes direct anon/authenticated access.
- Pages workflow uses minimal explicit permissions.

## Manual browser checks
- Desktop two-pane layout and 360px sidebar.
- Mobile list-to-conversation navigation.
- Light/dark themes.
- Scroll containment and mobile keyboard behavior.
- Install prompt and offline shell fallback over HTTPS.
- Zoom prevention on target mobile browsers; record platform overrides.
- Screen-reader labels and keyboard navigation.

## Backend checks before production
- Apply migration to non-production Supabase and verify RLS.
- Meta webhook GET verification and invalid-token rejection.
- Valid/invalid HMAC signature tests.
- Duplicate webhook delivery test.
- Normalize/persist inbound messages and status updates.
- Outbound authorization, idempotency, abuse and Meta test-number tests.
- Media and Realtime authorization tests.
