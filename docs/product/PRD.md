# WAPST Product Brief

WAPST is a public, single-business WhatsApp Business Web Client that will manage customer conversations through the official Meta WhatsApp Cloud API.

## Product boundaries
- One business owner, one WhatsApp Business phone number, one WABA.
- Public website; no login, registration, or Supabase Auth.
- Frontend hosted on GitHub Pages.
- Supabase provides PostgreSQL, Edge Functions, Storage, and Realtime.
- Meta credentials remain server-side; browser never calls Meta Graph API.

## Core areas
Conversation list/search, message history, simple composer, contact management, template visibility, controlled media access, connection/synchronization status, PWA installation and offline app shell.

## Release definition
A frontend shell release is not a production messaging release. Production messaging requires configured Supabase, an approved operator-access model, Meta credentials, webhook subscription, applied migration, and end-to-end tests using a Meta test number.
