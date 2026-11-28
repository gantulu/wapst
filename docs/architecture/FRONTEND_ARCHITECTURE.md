# Frontend Architecture

## 1. Runtime and delivery

- The frontend is a static, mobile-only web application hosted through GitHub Pages.
- The repository's deployable frontend root is `public/`; the application entry is `public/index.html`.
- Runtime code uses HTML, CSS, and native JavaScript ES modules.
- No frontend framework, TypeScript compilation, bundler, or generated build directory is required by the current implementation.
- Asset references are relative so the app can run under the GitHub Pages project subpath.

## 2. Source structure

The current frontend source layout is:

```text
public/
├── index.html
├── manifest.webmanifest
├── sw.js
├── assets/
└── src/
    ├── app/
    │   ├── bootstrap.js
    │   ├── pwa.js
    │   └── zoom-guard.js
    ├── core/
    │   └── config.js
    ├── features/
    │   └── chats/
    ├── services/
    └── styles/
        ├── tokens.css
        └── app.css
```

Responsibilities:
- `index.html`: static document shell, semantic UI regions, stylesheets, Supabase JS CDN include, and bootstrap module.
- `src/app/bootstrap.js`: UI initialization, preview chat rendering, navigation between the chat list and conversation, theme persistence, and foundation registration.
- `src/app/pwa.js`: Service Worker registration.
- `src/app/zoom-guard.js`: viewport and zoom interaction guard.
- `src/core/`: public, non-secret frontend configuration.
- `src/features/`: feature-specific UI and preview data.
- `src/services/`: future backend adapters; presence of this directory does not imply a connected API.
- `src/styles/`: design tokens and application layout styles.

## 3. Product layout contract

- The supported product UX is mobile-only and single-column.
- The chat list and conversation view are alternate views; selecting a chat opens the conversation and the back action returns to the list.
- The application shell is full-height; `html`, `body`, and `#app` use the approved full-height layout contract.
- The root application shell uses a flex-column layout; the primary content region expands and owns its intended scrolling behavior.
- Message history is independently scrollable and the composer remains at the bottom of the conversation view.
- Mobile safe-area insets and virtual keyboard viewport behavior are part of the frontend requirement.
- Do not introduce desktop two-pane behavior or desktop-specific layout requirements.

## 4. Current data and interaction state

- The current chat list and message history are rendered from local demo records.
- Demo records are preview data, not WhatsApp data and not database records.
- The composer is disabled and its submit handler prevents default form submission.
- Theme selection is stored in browser localStorage under `wapst-theme`; this is a UI preference, not business data or an authorization credential.
- The frontend currently does not retrieve private conversations or send messages through Supabase.

## 5. PWA and cache boundary

- The manifest and Service Worker are served from the `public/` application root.
- `pwa.js` registers `./sw.js` with a relative `./` scope.
- The Service Worker uses a path-scoped cache namespace.
- Navigation requests use network-first behavior with the cached application shell as an offline fallback.
- Same-origin, in-scope static GET assets use cache-first behavior.
- Supabase Functions, REST, Storage, Realtime, and generic `/api/` paths bypass this cache handler.
- Cache Storage is for the static application shell/assets only; private messages, contacts, credentials, and business records must not be cached there.
- The existing offline capability is an app-shell foundation only. It is not offline data access, message synchronization, or an IndexedDB queue.

## 6. Backend integration boundary

- The browser may contain only public Supabase project configuration and a publishable key.
- The browser must never call Meta Graph API directly or contain Meta credentials or the Supabase service-role key.
- No private-data frontend integration is active until a separately approved operator access policy and API contract exist.
- Future IndexedDB use for business data or pending operations requires an approved data contract, retention policy, and synchronization design.

## 7. Implementation status

| Capability | Status |
|---|---|
| Static mobile UI shell | Implemented; browser QA pending |
| Local demo chat rendering | Implemented; preview-only |
| Theme preference persistence | Implemented |
| Service Worker app-shell cache | Implemented; lifecycle/offline QA pending |
| Private conversation API integration | Not implemented; access policy unresolved |
| Message sending | Disabled |
| IndexedDB business-data synchronization | Not implemented |
| Private Realtime subscription | Not implemented |
