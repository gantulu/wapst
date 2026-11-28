# WAPST Product Brief

WAPST is a public, single-business WhatsApp Business Web Client that will manage customer conversations through the official Meta WhatsApp Cloud API.

## Product boundaries
- One business owner, one WhatsApp Business phone number, one WABA.
- Public website; no login, registration, or Supabase Auth.
- **Mobile-only product UX:** a single-column interface designed for mobile viewport sizes.
- Desktop two-pane layout and desktop-specific responsive behavior are not part of the approved product scope.
- Frontend hosted on GitHub Pages.
- Supabase provides PostgreSQL, Edge Functions, Storage, and Realtime.
- Meta credentials remain server-side; browser never calls Meta Graph API.

## Core areas
Conversation list/search, message history, simple composer, contact management, template visibility, controlled media access, connection/synchronization status, PWA installation and offline app shell.

## Primary interaction model
- The chat list is the primary navigation view.
- Selecting a conversation opens its single-column conversation view.
- A back action returns to the chat list.
- Message history scrolls independently; the composer remains at the bottom of the conversation view.
- The application shell fills the available viewport and uses a flex-column layout with a flexible, independently scrollable content region.
- Mobile safe-area insets and virtual keyboard viewport behavior must be respected.

## Release definition
A frontend shell release is not a production messaging release. Production messaging requires configured Supabase, an approved operator-access model, Meta credentials, webhook subscription, applied migration, and end-to-end tests using a Meta test number.
