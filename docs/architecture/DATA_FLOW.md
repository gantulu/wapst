# Data Flow

## Inbound webhook foundation
1. Meta sends HTTPS GET verification or POST notification.
2. GET compares configured verify token and returns challenge.
3. POST reads raw request body.
4. POST validates X-Hub-Signature-256 using WHATSAPP_APP_SECRET.
5. JSON parsing occurs only after signature validation.
6. Raw event is persisted with a deterministic payload hash for duplicate suppression.
7. Message/status normalization and Realtime fan-out remain follow-up work.

## Outbound message — not active
1. Frontend requests an approved send operation.
2. Backend authenticates operator and validates request.
3. Backend sends through Meta Graph API.
4. Backend persists provider message ID.
5. Webhook updates delivery/read/failure state.

Outbound flow is disabled pending an approved operator access model.
