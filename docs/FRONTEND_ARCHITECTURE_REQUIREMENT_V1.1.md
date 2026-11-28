# WAPST Frontend Architecture Requirement V1.1

**Status:** Approved baseline  
**Repository:** `gantulu/wapst`  
**Target branch:** `main`  
**Supersedes:** V1.0  
**Scope:** Frontend architecture, runtime, repository organization, PWA/offline behavior, security boundaries, and quality gates.

V1.1 clarifies and strengthens V1.0. All decisions ARC-01 through ARC-10 remain unchanged. V1.0 is retained as historical version documentation.

## 1. Product and runtime baseline

- Product: mobile-only WhatsApp-style web application.
- Frontend: static HTML5, CSS3, and vanilla JavaScript.
- JavaScript: browser-native ES Modules.
- Framework, TypeScript, bundler, and build tool: none.
- Entry point: one root `index.html`.
- Navigation: JavaScript-managed views with hash-based routes.
- Deployment target: GitHub Pages through GitHub Actions.
- PWA: installable architecture with defined offline app-shell behavior.
- Backend integration target: Supabase.
- UI must access backend capabilities through service/adaptor modules, never directly.

## 2. Approved architecture decisions

The following decisions are carried forward without change.

| ID | Area | Approved decision |
|---|---|---|
| ARC-01 | Repository and folder organization | Hybrid: app, core, features, shared, services, styles, and assets |
| ARC-02 | Application navigation | Hybrid: one HTML entry point, JS-managed views, hash-based routing |
| ARC-03 | CSS organization | Hybrid: global tokens/base/themes plus component- and feature-level styles |
| ARC-04 | JavaScript organization | Hybrid modular architecture using native ES Modules |
| ARC-05 | Deployment target | GitHub Pages; deployment workflow managed through GitHub Actions |
| ARC-06 | Client-side storage | Hybrid: IndexedDB, LocalStorage, and Cache API for distinct responsibilities |
| ARC-07 | Service Worker | One root entry point with modular Service Worker logic |
| ARC-08 | Asset organization | Hybrid: global assets plus feature-owned assets |
| ARC-09 | Backend integration | Hybrid service/adaptor architecture for Supabase; feature logic remains feature-owned |
| ARC-10 | Build and code organization | One `index.html`, separated CSS and native JS modules, no bundler |

## 3. Required logical repository structure

```text
wapst/
├── index.html
├── manifest.webmanifest
├── service-worker.js
├── assets/
│   ├── branding/
│   ├── icons/
│   ├── images/
│   ├── fonts/
│   └── splash/
├── src/
│   ├── app/
│   │   ├── bootstrap.js
│   │   ├── router.js
│   │   └── navigation.js
│   ├── core/
│   │   ├── state/
│   │   ├── events/
│   │   ├── storage/
│   │   ├── service-worker/
│   │   └── utils/
│   ├── features/
│   │   ├── dashboard/
│   │   │   ├── view.js
│   │   │   ├── controller.js
│   │   │   └── assets/
│   │   ├── conversations/
│   │   │   ├── view.js
│   │   │   ├── controller.js
│   │   │   └── assets/
│   │   ├── contacts/
│   │   │   ├── view.js
│   │   │   ├── controller.js
│   │   │   └── assets/
│   │   ├── media/
│   │   │   ├── view.js
│   │   │   ├── controller.js
│   │   │   └── assets/
│   │   └── settings/
│   │       ├── view.js
│   │       ├── controller.js
│   │       └── assets/
│   ├── shared/
│   │   ├── components/
│   │   ├── helpers/
│   │   └── constants/
│   ├── services/
│   │   ├── supabase/
│   │   │   ├── client.js
│   │   │   └── config.js
│   │   ├── api/
│   │   └── sync/
│   └── styles/
│       ├── tokens/
│       │   ├── colors.css
│       │   ├── typography.css
│       │   └── spacing.css
│       ├── base/
│       │   ├── reset.css
│       │   └── global.css
│       ├── themes/
│       │   ├── light.css
│       │   └── dark.css
│       ├── layout/
│       │   └── app.css
│       ├── components/
│       └── features/
│           ├── dashboard.css
│           ├── conversations.css
│           ├── contacts.css
│           ├── media.css
│           └── settings.css
├── docs/
│   ├── FRONTEND_ARCHITECTURE_REQUIREMENT_V1.md
│   └── FRONTEND_ARCHITECTURE_REQUIREMENT_V1.1.md
└── README.md
```

This is the required logical structure, not a requirement to create empty folders immediately. Add directories when their implementation begins; use placeholder files only when Git needs to retain an otherwise empty directory.

## 4. Mobile-only application shell

### 4.1 Layout rules

- The application UI is mobile-only; desktop-specific application layouts are out of scope.
- The app shell occupies the available viewport height.
- The root layout is a vertical flex container.
- The main content region consumes remaining height and owns vertical scrolling.
- The app shell must prevent unintended horizontal overflow.
- Header/navigation placement is owned by the app shell; feature views must not create competing page-level scroll containers.

### 4.2 Required structure

```text
html
└── body
    └── #root
        ├── app-header
        ├── app-content
        └── app-navigation
```

### 4.3 Baseline CSS contract

```css
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
}

body {
  overflow: hidden;
}

#root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  height: 100dvh;
  min-height: 0;
  overflow: hidden;
}

.app-content {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
}
```

- Keep the `100%` height fallback and use dynamic viewport units where supported.
- Apply safe-area insets to the relevant shell regions.
- Account for virtual-keyboard and visual-viewport changes when forms or the message composer are focused.
- Do not use fixed heights that prevent the content region from adapting to viewport changes.
- Preserve the previously approved product requirement to disable user zoom through viewport configuration. Do not add JavaScript gesture interception or other zoom-blocking hacks. Record and test browser-specific behavior; browser accessibility overrides may take precedence.

## 5. Application navigation

- `index.html` is the only HTML application entry point.
- Startup is owned by `src/app/bootstrap.js`.
- Use hash routes, for example `#/conversations`, to avoid server rewrite dependencies.
- Browser Back and Forward must work.
- Refreshing the application at its published URL must not break the app shell.
- Feature views and controllers remain independently organized.
- No external router is permitted in this baseline.

## 6. CSS architecture

- Design tokens are the source of truth for shared visual values.
- Global CSS is limited to reset, base elements, and application-wide defaults.
- Light and dark themes use CSS custom properties.
- Shared components own reusable component styles.
- Feature styles are owned by their corresponding feature; include media styling when the media feature is implemented.
- Avoid duplicated declarations, uncontrolled global selectors, and cross-feature style dependencies.

## 7. JavaScript architecture and dependency rules

- Use native ES Modules only.
- No framework, TypeScript, bundler, or external router.
- `app/`: bootstrap, routing, navigation, and application lifecycle.
- `core/`: shared primitives such as state, events, storage abstractions, and utilities; never use it as a feature-business-logic dumping ground.
- `features/`: feature-specific views, controllers, and business logic.
- `shared/`: genuinely reusable components, helpers, and constants.
- `services/`: external integrations, API adapters, and synchronization orchestration.

Dependency direction:

```text
app       → core, features, services, shared
features  → core, shared, services
services  → core, shared
shared    → core
core      → no feature dependency
```

- Core and shared modules must not import feature modules.
- A feature must not depend on another feature's internal implementation.
- Cross-feature communication must use explicit contracts or shared events.
- Circular dependencies are prohibited.
- Keep module imports relative to their owning module and verify every import path.

## 8. Client-side storage and offline behavior

| Mechanism | Responsibility |
|---|---|
| IndexedDB | Structured local data, including contacts, conversations, messages, media metadata, and eligible offline-operation queues |
| LocalStorage | Small, non-sensitive preferences, such as selected theme |
| Cache API | Application shell and explicitly selected static/runtime resources, managed by the Service Worker |
| Supabase | Backend persistence and synchronization |

### 8.1 Offline guarantees and limits

- Previously cached app-shell resources must allow the application shell to open offline after a successful precache.
- Previously persisted local data must remain readable offline.
- Only explicitly supported operations may enter the offline queue.
- Operations requiring a server must remain pending until connectivity returns.
- WhatsApp message delivery and receipt cannot be guaranteed without network connectivity.
- A Service Worker is event-driven; do not assume it runs continuously or guarantees background synchronization.

### 8.2 Queue and synchronization contract

- Each queued operation must have a stable unique identifier.
- Define operation state, retry eligibility, retry limits, and backoff behavior.
- Make retry processing idempotent where the backend contract supports it.
- Distinguish pending, in-progress, succeeded, retryable failure, and permanent failure states.
- Define conflict detection and reconciliation; never silently overwrite conflicting data.
- Do not treat browser online status as proof that backend synchronization succeeded.
- Document the source of truth and ownership boundary for each synchronized data entity.

### 8.3 Storage security

- Never store service-role keys or backend secrets in browser storage or frontend assets.
- LocalStorage is restricted to non-sensitive preferences.
- Define retention and cleanup behavior for locally persisted message/media data before implementation.

## 9. Service Worker and PWA

### 9.1 Service Worker architecture

- `service-worker.js` is the single root entry point and must remain within the application scope.
- Registration and lifecycle coordination are centralized.
- Cache strategies and supporting logic are separated under `src/core/service-worker/`.
- Responsibilities include precache, runtime cache, offline fallback, cache versioning, and old-cache cleanup.

### 9.2 Module compatibility

- If using a module Service Worker, register it with `type: "module"` and use static imports only.
- Dynamic `import()` is prohibited inside Service Workers.
- Do not use `importScripts()` from a module Service Worker.
- The supported browser matrix must explicitly support the selected Service Worker mode before implementation. If it does not, select and document a compatible classic-worker strategy rather than silently assuming module support.

### 9.3 Lifecycle and cache policy

- Handle install, activate, fetch, update, and cleanup lifecycle events.
- Version cache names and remove only obsolete caches owned by this application.
- Precache only stable app-shell resources.
- Select runtime strategies deliberately for eligible resources.
- Do not indiscriminately cache private, authenticated, or user-specific API responses.
- Provide a safe offline fallback and a recoverable update path.
- Do not assume a Service Worker will execute continuously in the background.

### 9.4 Manifest

The web app manifest must define and validate at least:

- `name`
- `short_name`
- `start_url`
- `scope`
- `display`
- `theme_color`
- `background_color`
- `icons` with appropriate sizes and purposes

Use values that resolve within the deployed application path. Verify that `start_url` is within the declared manifest scope.

## 10. Asset architecture

- Global branding, icons, images, fonts, and splash assets belong under `assets/`.
- Feature-specific assets belong under the owning feature's `assets/` directory.
- Reuse shared assets; do not duplicate files across features.
- Prefer SVG for vector artwork and WebP/AVIF for raster artwork when supported by the target browser matrix and fallback policy.
- Only stable application-shell assets are precached by default.
- All asset URLs must be verified from the deployed project-site URL, not only from localhost.

## 11. Supabase integration and security boundary

- Supabase client initialization is isolated under `src/services/supabase/`.
- API adapters are isolated under `src/services/api/`.
- Synchronization orchestration is isolated under `src/services/sync/`.
- Feature business logic uses service/adaptor interfaces; UI code does not call Supabase directly.
- Browser configuration may contain only values explicitly intended for public clients.
- Supabase service-role keys and all backend secrets must never be shipped to the browser.
- Enforce database authorization through appropriate Row Level Security policies and server-side controls; frontend checks are not an authorization boundary.
- Authentication/session design, if required by product scope, must be specified separately and must not be inferred from this architecture document.

## 12. GitHub Pages compatibility

- The application must run as static files; no server-side runtime is assumed.
- Treat this repository as a project site unless the Pages configuration explicitly establishes otherwise.
- Never assume the app is hosted at the domain root.
- Avoid domain-root-relative references such as `/assets/...` unless the repository base path is explicitly included.
- Resolve HTML assets, CSS URLs, dynamic resource URLs, and Service Worker registration/cache URLs against the application base path.
- Keep module imports relative to the importing module.
- Use hash routing; do not require server-side route rewrites.
- Manifest `start_url` and `scope`, plus Service Worker registration and scope, must remain within the deployed project-site path.
- The static publishing artifact must contain `index.html` at its top level.
- GitHub Pages settings, Actions permissions, workflows, secrets, and deployment configuration are outside this document's implementation authorization and require separate approval.

## 13. Browser support policy

Before implementation, publish a browser compatibility matrix covering the supported mobile browser families and minimum versions. Verify at least:

- Native ES Modules and module MIME types.
- IndexedDB and Cache API.
- Service Worker and the selected classic/module mode.
- Web App Manifest and installation behavior.
- CSS custom properties and dynamic viewport units.
- Safe-area insets and virtual-keyboard behavior.
- Required media formats and relevant Web APIs.

Do not claim compatibility without testing. Unsupported capabilities must have a documented fallback or be explicitly declared unsupported.

## 14. Testing and quality gates

Testing must not introduce a framework, bundler, or dependency without separate approval.

### 14.1 Static checks

- Validate HTML structure.
- Check CSS syntax and stylesheet references.
- Check JavaScript syntax and module import paths.
- Detect broken asset paths and case-sensitive path mismatches.
- Check for accidental backend secret exposure.
- Review dependency direction and circular imports.

### 14.2 Functional verification

- Bootstrap and initial app-shell rendering.
- Hash navigation and browser Back/Forward.
- Feature view mounting and cleanup.
- Light/dark theme behavior.
- Root flex layout and content-only scrolling.
- Mobile viewport, safe-area, and virtual-keyboard behavior.
- IndexedDB persistence and LocalStorage preference behavior.
- Service Worker registration, scope, update, and cache cleanup.
- Offline app-shell and local-data access after successful caching/persistence.
- Offline queue retry and conflict handling.
- Supabase access through service/adaptor boundaries.

### 14.3 Deployment verification

- Published GitHub Pages project-site URL and base path.
- Root entry file availability.
- CSS, JS module, image, font, and manifest loading.
- Service Worker script URL and scope.
- Hash-route navigation and refresh.
- PWA installation behavior on supported browsers.
- Mobile layout without unintended horizontal overflow.

### 14.4 Release gate

Do not declare an implementation release-ready while any of these remain:

- Broken module imports or asset URLs.
- Exposed backend secrets.
- Failed app-shell loading from the deployed project-site path.
- Broken hash navigation or browser history behavior.
- Unsafe caching of private/user-specific responses.
- Unhandled critical offline queue states.
- Unintended horizontal overflow or a broken mobile app shell.
- Unverified browser compatibility for required platform capabilities.

The initial implementation may use a documented manual verification checklist. Automated checks can be introduced only within the approved no-bundler/no-dependency constraints or through separate approval.

## 15. Scope boundaries

This requirement defines architecture and quality expectations. It does not authorize:

- Implementation of WhatsApp screens or feature behavior.
- Supabase project, database, RLS, Edge Function, Storage, or secret changes.
- GitHub Pages settings or deployment changes.
- GitHub Actions workflow, permissions, or secrets changes.
- Addition of frameworks, TypeScript, bundlers, or dependencies.
- Production data migration or API calls.

Each of these requires separate explicit authorization.

## 16. Acceptance criteria

V1.1 is the frontend architecture baseline when:

1. ARC-01 through ARC-10 remain unchanged.
2. Mobile-only app-shell structure, sizing, and scroll ownership are explicit.
3. The previously approved zoom restriction is retained without JavaScript gesture hacks.
4. Offline guarantees and network-dependent limitations are explicit.
5. Storage responsibilities, queue states, and synchronization boundaries are documented.
6. JavaScript dependency direction is explicit.
7. Service Worker lifecycle, module restrictions, cache policy, and manifest requirements are explicit.
8. GitHub Pages project-site base-path behavior is explicit across assets, modules, manifest, and Service Worker.
9. Supabase security boundaries are explicit.
10. Browser compatibility and testing gates are required before implementation.
11. No deployment or backend configuration is changed without separate authorization.

## 17. Version history

- **V1.0:** Initial approved architecture baseline.
- **V1.1:** Approved clarification of mobile app shell, offline behavior, dependency direction, Service Worker/PWA rules, GitHub Pages base path, Supabase security boundary, browser support, and quality gates. ARC-01 through ARC-10 are unchanged.
