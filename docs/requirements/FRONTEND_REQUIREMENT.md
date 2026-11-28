# Frontend Requirement

## Product and technology
- WAPST is a **mobile-only** WhatsApp Business Web Client.
- Vanilla JavaScript ES Modules; no framework or bundler.
- Public, no-login frontend.
- Do not introduce a desktop two-pane interface or desktop-specific product layout.

## Layout and interaction
- Use a single-column mobile navigation and conversation flow.
- The chat list occupies the available application viewport until a conversation is selected.
- Selecting a conversation displays the conversation view; a back action returns to the chat list.
- The application shell fills the available viewport: html, body, and #app use 100% width and height.
- #app uses a flex-column layout.
- The primary content region uses flex: 1 and owns its intended scrolling behavior; nested scroll containers use min-height: 0 where required.
- Message history scrolls independently and the composer remains at the bottom of the conversation view.
- Respect mobile safe-area insets and virtual keyboard viewport behavior.
- Do not define desktop breakpoints, desktop sidebar dimensions, or a desktop two-pane mode as product requirements.

## Interface
- Simple composer; disabled until backend access contract is ready.
- Light/dark theme; system preference by default and manual toggle.
- Use the approved design-system requirements for visual tokens and component behavior.

## PWA and client data
- PWA manifest, Service Worker, app-shell cache, and offline shell fallback.
- IndexedDB for durable business data/pending operations only after data contract approval.
- Never cache private messages in Cache Storage.
- Distinguish the current app-shell offline foundation from any future offline data synchronization capability.

## Security and integration
- Never call Meta Graph API from browser.
- No privileged credentials in frontend assets.
- Integrate with backend only through the approved API contract.
