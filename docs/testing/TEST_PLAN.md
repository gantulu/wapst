# Test Plan

## Automated repository checks
- Public manifest parses as JSON and uses the project-site relative start URL/scope.
- Public frontend JavaScript passes Node syntax checks.
- Every Service Worker app-shell path resolves inside public/.
- Service Worker uses a scope-specific cache namespace and does not use global CacheStorage.match.
- Activation cleanup is limited to WAPST cache names plus the known legacy WAPST cache.
- Public deployment directory contains no docs, Supabase source, tests, workflow files, or package metadata.
- Zoom Guard detects zoom-in and zoom-out through VisualViewport and devicePixelRatio signals; devicePixelRatio remains a heuristic and is tested both as a secondary signal and fallback.
- Migration enables RLS and revokes direct anon/authenticated access.

## Manual browser checks
- Desktop two-pane layout and 360px sidebar.
- Mobile list-to-conversation navigation.
- Light/dark themes.
- Scroll containment and mobile keyboard behavior.
- Install prompt and offline shell fallback over HTTPS.
- Cache cleanup does not remove another application cache on the same origin.
- API paths are not cached.
- Zoom-in and zoom-out overlay behavior on target mobile browsers.
- Desktop browser zoom changes and Ctrl/Cmd+0 recovery.
- Screen-reader labels and keyboard navigation.

## Deployment checks
- Validate the workflow before deployment.
- Inspect artifact contents and verify only public/ files are included.
- Verify Pages source is GitHub Actions.
- Verify deployment and live URL after publishing-source configuration.

## Backend checks before production
- Apply migration to non-production Supabase and verify RLS.
- Meta webhook GET verification and invalid-token rejection.
- Valid/invalid HMAC signature tests.
- Duplicate webhook delivery test.
- Normalize/persist inbound messages and status updates.
- Outbound authorization, idempotency, abuse and Meta test-number tests.
- Media and Realtime authorization tests.
