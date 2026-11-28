# Database Schema — Initial
The migration creates seven approved single-business tables:
- app_settings: non-sensitive application settings.
- contacts: WhatsApp contact identity.
- conversations: one conversation per contact in initial single-number model.
- messages: inbound/outbound message, provider ID, client idempotency ID, status and payload.
- message_templates: synchronized Meta template metadata.
- webhook_events: signed raw webhook payload and processing state.
- media_files: private Storage object metadata.

All tables enable RLS. No policies or table grants are given to anon/authenticated. service_role receives table privileges for server-side functions. This is a local migration artifact only; it has not been applied remotely.
