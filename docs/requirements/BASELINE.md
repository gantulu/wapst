# WAPST Approved Baseline

## Product and stack
- WhatsApp Business Web Client.
- Vanilla HTML5, CSS3, JavaScript ES Modules; no framework or bundler.
- PWA using Manifest, Service Worker, and IndexedDB capability.
- Supabase backend; Meta WhatsApp Cloud API is called only by server-side Edge Functions.
- No login, registration, Supabase Auth, multi-account, or multi-tenant.

## Layout and visual direction
- **Mobile-only product UX.** The supported product interface is a single-column mobile experience.
- Desktop two-pane layout, desktop sidebar sizing, and desktop-specific responsive behavior are not product requirements.
- Keep navigation and conversation interaction in a single-column mobile flow.
- Light and dark themes.
- Simple message composer.
- html/body/#app occupy 100% height; app root is a flex-column layout; the primary content region expands and owns its intended scrolling behavior.
- Respect mobile safe-area insets and virtual keyboard viewport behavior.
- Palette anchors: #075E54, #25D366, #EFEAE2, #FFFFFF, #D9FDD3.
- Arial/system sans-serif; 8–12px component radius.

## Zoom prevention
Approved intent is to prevent zoom as far as browser behavior permits: viewport maximum-scale=1 and user-scalable=no; touch-action pan-x pan-y; block gesture, multi-touch, Ctrl/Meta shortcuts, and Ctrl/Meta-wheel where supported; show an interaction-blocking overlay when VisualViewport indicates zoom. Browser/OS/accessibility overrides may bypass page restrictions; universal prevention cannot be guaranteed.

## Security
- No privileged credential in frontend, local storage, IndexedDB, Git, or Pages artifact.
- RLS on every application table; no direct anon/authenticated access to private business data.
- Edge Functions enforce authorization and validation.
- Webhook POST validates X-Hub-Signature-256 against exact raw body.
- Webhook retries must be idempotent.
- Message statuses include sent, delivered, read, failed; inbound received is distinct.
- HTTP send acceptance is not delivery confirmation.

## Conflict resolution
- The latest explicit confirmation selects Vanilla JavaScript + PWA (baseline B). This supersedes the previous static-only frontend decision only for approved PWA behavior.
- The approved product layout is mobile-only and single-column. This supersedes earlier desktop + mobile and desktop two-pane layout statements.
- Desktop sidebar width and desktop-specific responsive layout are not active requirements.
- Other approved theme, composer, application-shell, and zoom requirements remain in force unless explicitly changed.
- If a future document conflicts with these decisions, follow the approved decision and resolve the document conflict before implementation; do not silently broaden product scope.
