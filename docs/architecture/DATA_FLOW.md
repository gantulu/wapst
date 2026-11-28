# Data Flow

## 1. Frontend preview flow (current)

1. The browser loads `public/index.html` from GitHub Pages.
2. The bootstrap module imports local demo chat records.
3. The chat list and message history are rendered from those local records.
4. Selecting a chat switches from the list view to the conversation view; the back action returns to the list.
5. The composer remains disabled and its submit handler prevents default submission.
6. No private conversation data is retrieved from Supabase and no message is sent to Meta.

Preview data must never be presented as live WhatsApp conversation data.

## 2. PWA app-shell flow (current)

1. The frontend registers `./sw.js` with scope `./`.
2. The Service Worker precaches the static app shell during installation.
3. In-scope same-origin navigation requests use network-first behavior and fall back to the cached shell when offline.
4. In-scope same-origin static GET assets use cache-first behavior.
5. Supabase Functions, REST, Storage, Realtime, and generic API paths bypass the Service Worker cache handler.

This flow provides an offline application shell only. It does not provide offline private messages, queued sends, IndexedDB persistence, or synchronization.

## 3. Inbound webhook receipt flow (implemented in source)

1. Meta sends an HTTPS GET verification request or POST notification to the `whatsapp-webhook` Edge Function.
2. For GET, the function checks `hub.mode=subscribe`, the configured verify token, and the challenge; it returns the challenge as plain text when valid.
3. For POST, the function reads the exact raw request body.
4. The function rejects an oversized body (current check: raw JavaScript string length greater than 1,000,000).
5. The function validates `X-Hub-Signature-256` using HMAC-SHA256 and `WHATSAPP_APP_SECRET`.
6. JSON parsing occurs only after successful signature validation.
7. The function hashes the raw body with SHA-256 and upserts the event payload into `webhook_events` using `event_key`, ignoring duplicate keys.
8. The function returns `{ "received": true }` after successful persistence.

The current flow stops at durable raw-event receipt. It does not yet normalize inbound messages or delivery/read/failure statuses into domain tables, update conversations, or publish Realtime events.

## 4. Outbound message flow (disabled)

The `send-message` endpoint currently rejects every POST with HTTP 503 and error code `OPERATOR_ACCESS_POLICY_NOT_CONFIGURED`. It does not validate a message body, call Meta Graph API, persist an outbound message, or return a provider message ID.

A future outbound flow requires an explicitly approved operator-access policy, a finalized request/response contract, server-side validation, idempotency, Meta API handling, and persistence. This future flow is not active.

## 5. Future private-data flow (not implemented)

Conversation reads, message history, contact management, media retrieval, and Realtime updates require an approved operator authorization model. Do not design a public browser-to-database path or expose shared credentials as a workaround for the absence of login.
