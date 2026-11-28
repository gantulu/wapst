# API Contract — Initial

## Common error shape
```json
{ "error": { "code": "STABLE_ERROR_CODE", "message": "Safe client-facing message" } }
```

## Implemented: whatsapp-webhook
- Methods: GET and POST.
- GET: Meta verification query parameters; returns challenge only when verify token matches.
- POST: requires X-Hub-Signature-256; validates exact raw body before JSON parsing; persists deduplicated raw event.
- Server secrets: WHATSAPP_VERIFY_TOKEN, WHATSAPP_APP_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
- Does not yet normalize messages/statuses into domain tables.

## Deliberately disabled: send-message
- Method: POST.
- Returns HTTP 503 with OPERATOR_ACCESS_POLICY_NOT_CONFIGURED.
- No caller is authorized. Do not remove guard or expose an API key to frontend without approved security design.

## Not implemented
get-conversations, get-messages, manage-contacts, get-media, get-templates, get-connection-status. Define request/response/error schemas before implementation.
