# Security Architecture

- Public frontend does not imply public business data.
- No login/Supabase Auth is currently part of the product.
- No privileged key in browser code, local storage, IndexedDB, Git, or Pages artifact.
- RLS enabled on all application tables; direct anon/authenticated access revoked.
- Edge Functions validate callers and inputs.
- Meta webhook POST signature checked against exact raw body.
- CORS is not authentication.
- send-message fails closed until operator access is approved.
- Private media requires controlled server-side access.
- Realtime on private records remains disabled until authorization is designed and tested.

Expected server-side secrets: WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_BUSINESS_ACCOUNT_ID, WHATSAPP_APP_SECRET, WHATSAPP_VERIFY_TOKEN, META_GRAPH_API_VERSION, SUPABASE_SERVICE_ROLE_KEY, plus any approved operator-access secret. Never commit values.
