# API Contract — Current Repository Behavior

## 1. Contract status and conventions

This document describes the behavior present in the current Edge Function source. It does not define unimplemented product APIs.

Base URL pattern:

```text
https://<project-ref>.supabase.co/functions/v1
```

All JSON responses use `Content-Type: application/json; charset=utf-8`, except the successful webhook GET challenge response, which is plain text. Error bodies are not yet fully normalized: some current errors include both `code` and `message`, while others include only `code`. Clients must not assume a message field exists.

## 2. CORS and preflight

Both current functions handle `OPTIONS` and return HTTP 200 with `ok`. Shared CORS behavior:
- Allowed headers: `authorization, apikey, content-type, x-hub-signature-256`.
- Allowed methods: `GET, POST, OPTIONS`.
- `Access-Control-Allow-Origin` is returned only when the request Origin exactly matches an entry in the server-side `ALLOWED_ORIGINS` environment variable.
- `Vary: Origin` is set.
- CORS is a browser policy, not authentication or authorization.

## 3. Implemented endpoint: webhook

### Endpoint

`GET|POST /whatsapp-webhook`

Function configuration currently sets `verify_jwt = false`; webhook verification is performed by the function's Meta-specific logic.

### GET — Meta webhook verification

Query parameters:
- `hub.mode`: must equal `subscribe`.
- `hub.verify_token`: must match server-side `WHATSAPP_VERIFY_TOKEN`.
- `hub.challenge`: challenge value returned to Meta.

Success:
- HTTP 200
- `Content-Type: text/plain`
- Response body is the exact challenge string.

Failure:
- HTTP 403
- JSON: `{ "error": { "code": "WEBHOOK_VERIFICATION_FAILED", "message": "Verification rejected." } }`

No authorization header is required by the current GET implementation.

### POST — signed event receipt

Required header:
- `X-Hub-Signature-256: sha256=<hex digest>`

Signature:
- HMAC-SHA256 using server-side `WHATSAPP_APP_SECRET`.
- The signature is checked against the exact raw request body before JSON parsing.
- Comparison uses the shared constant-time byte comparison helper.

Processing:
- Reads the request body as text.
- Rejects when JavaScript string length is greater than 1,000,000.
- Parses JSON only after signature validation.
- Computes SHA-256 of the raw body as `event_key`.
- Upserts `{ event_key, payload }` into `webhook_events` with conflict target `event_key` and `ignoreDuplicates: true`.
- Duplicate raw bodies are suppressed by the deterministic key.

Success:
- HTTP 200
- JSON: `{ "received": true }`

Current error responses:

| HTTP | Error code | Condition |
|---:|---|---|
| 401 | `INVALID_SIGNATURE` | Missing, malformed, or invalid signature |
| 400 | `INVALID_JSON` | Signed body is not valid JSON |
| 413 | `PAYLOAD_TOO_LARGE` | Raw body string length exceeds 1,000,000 |
| 503 | `WEBHOOK_NOT_CONFIGURED` | Required server secrets/configuration are missing |
| 500 | `EVENT_PERSISTENCE_FAILED` | Supabase event upsert fails |
| 405 | `METHOD_NOT_ALLOWED` | Method other than GET, POST, OPTIONS |

For errors listed above, the current JSON body is `{ "error": { "code": "<ERROR_CODE>" } }` unless a message is explicitly shown in the GET failure response.

The endpoint stores the raw event payload only. It does not normalize messages or statuses into domain tables.

## 4. Deliberately disabled endpoint: send-message

### Endpoint

`POST /send-message`

Function configuration currently sets `verify_jwt = false`. The function does not implement caller authentication or message processing.

- OPTIONS: HTTP 200 preflight response.
- POST: always HTTP 503.
- Other methods: HTTP 405 with `METHOD_NOT_ALLOWED`.

POST response:
```json
{
  "error": {
    "code": "OPERATOR_ACCESS_POLICY_NOT_CONFIGURED",
    "message": "Message sending is disabled until an operator access policy is approved and configured."
  }
}
```

No request body schema is active. No caller is authorized. The function does not call Meta Graph API or write a message record. Do not remove this guard or embed a shared operator key in frontend assets without a separately approved security design.

## 5. Not implemented endpoints

The following are future capabilities, not current API routes:
- `get-conversations`
- `get-messages`
- `manage-contacts`
- `get-media`
- `get-templates`
- `get-connection-status`

Before implementation, each requires an approved caller authorization model and explicit method, request schema, response schema, error contract, pagination/idempotency rules where applicable, and security tests.

## 6. Secret and configuration boundary

The current webhook function reads:
- `WHATSAPP_VERIFY_TOKEN`
- `WHATSAPP_APP_SECRET`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

The current `send-message` function does not read secrets. The shared CORS helper reads `ALLOWED_ORIGINS`.

Meta access tokens and other future integration secrets must remain server-side. Never put secrets in browser code, public database rows, API responses, or Git history.

## 7. Contract gaps

The following are explicitly unresolved and must be addressed before expanding API functionality:
- Consistent error envelope and stable error messages.
- Approved operator authentication and authorization.
- Rate limiting and abuse prevention.
- Webhook event normalization and processing lifecycle.
- Outbound request validation, idempotency, provider response, and status reconciliation.
- Pagination and authorization for private conversation/message reads.
- Media authorization and download/upload limits.
- Realtime authorization and event contract.
