# WAPST Approved Baseline

## Product and stack
- WhatsApp Business Web Client.
- Vanilla HTML5, CSS3, JavaScript ES Modules; no framework or bundler.
- PWA using Manifest, Service Worker, and IndexedDB capability.
- Supabase backend; Meta WhatsApp Cloud API is called only by server-side Edge Functions.
- No login, registration, Supabase Auth, multi-account, or multi-tenant.

## Layout and visual direction
- Responsive desktop and mobile.
- Desktop follows standard WhatsApp Web two-pane pattern.
- Desktop sidebar width: 360px.
- Mobile uses a single-column navigation flow.
- Light and dark themes.
- Simple message composer.
- html/body/#app occupy 100% height; app root is a flex layout; content regions scroll independently.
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
The latest explicit confirmation selects Vanilla JavaScript + PWA (baseline B). This supersedes the previous static-only frontend decision only for approved PWA behavior. Previously locked desktop/mobile, sidebar, theme, composer, and zoom requirements remain in force.
