# WAPST Frontend Architecture Requirements V1.0

**Status:** Approved baseline  
**Repository:** `gantulu/wapst`  
**Target branch:** `main`  
**Scope:** Frontend architecture and repository organization requirements. This document defines architecture; it does not authorize implementation of application features beyond the structure and documentation explicitly requested.

## 1. Product and runtime baseline

- Product target: mobile-only WhatsApp-style web application.
- Frontend: static HTML5, CSS3, and vanilla JavaScript.
- JavaScript modules: native ES Modules.
- Frameworks: none.
- TypeScript: none.
- Bundler/build tool: none.
- Deployment target: GitHub Pages, with GitHub Actions as the deployment mechanism.
- PWA: installable/offline-capable architecture.
- Backend integration target: Supabase.
- UI must not access backend clients directly; access goes through service/adaptor modules.

## 2. Architecture decisions

The following decisions consolidate the approved recommendations. Repeated questions about Service Worker and assets are treated as confirmations of the earlier decisions, not separate architecture layers.

| ID | Area | Approved decision |
|---|---|---|
| ARC-01 | Repository and folder organization | Hybrid, separating application core, features, shared modules, services, styles, and global assets |
| ARC-02 | Application navigation | Hybrid navigation: one HTML entry point with JavaScript-managed views and hash-based routing |
| ARC-03 | CSS organization | Hybrid CSS: global tokens/base/theme plus component- and feature-level styles |
| ARC-04 | JavaScript organization | Hybrid modular architecture using native ES Modules |
| ARC-05 | Deployment target | GitHub Pages; deployment workflow managed through GitHub Actions |
| ARC-06 | Client-side storage | Hybrid storage: IndexedDB, LocalStorage, and Cache API for distinct responsibilities |
| ARC-07 | Service Worker | One root entry point with modular service-worker logic |
| ARC-08 | Asset organization | Hybrid: global assets plus feature-owned assets |
| ARC-09 | Backend integration | Hybrid service/adaptor architecture for Supabase; feature logic remains feature-owned |
| ARC-10 | Build and code organization | One `index.html`, separated CSS and native JavaScript modules, no bundler |

## 3. Required repository structure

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
│           └── settings.css
├── docs/
│   └── FRONTEND_ARCHITECTURE_REQUIREMENT_V1.md
└── README.md
```

This is the required logical structure. Empty directories may need a placeholder file (for example, `.gitkeep`) when they are first committed to Git.

## 4. Application shell and navigation

- `index.html` is the single application entry point.
- Application startup is owned by `src/app/bootstrap.js`.
- Internal navigation is handled by the application router.
- Use hash-based routes (for example, `#/conversations`) to avoid relying on server rewrite rules on GitHub Pages.
- Browser Back and Forward behavior must remain functional.
- Feature views and controllers must remain independently organized.
- The app shell must support the agreed mobile-only layout. Desktop-specific application layouts are outside this requirement.

## 5. CSS requirements

- Design tokens are the source of truth for colors, typography, spacing, and other shared visual values.
- Global styles are limited to reset, base elements, and application-wide defaults.
- Light and dark themes are supported through CSS custom properties.
- Shared components own reusable component styles.
- Feature-specific styles remain with the feature styling area.
- Avoid duplicated declarations, uncontrolled global selectors, and cross-feature style dependencies.

## 6. JavaScript requirements

- Use browser-native ES Modules.
- No framework, TypeScript, bundler, or external router is part of this baseline.
- `app/` owns bootstrap, routing, and navigation lifecycle.
- `core/` owns shared application primitives such as state, events, storage abstractions, and utilities; it must not become a dumping ground for feature business logic.
- `features/` owns feature-specific views, controllers, and business logic.
- `shared/` owns genuinely reusable UI components, helpers, and constants.
- `services/` owns external integrations and API adapters.
- Avoid circular dependencies and direct feature-to-feature implementation coupling.

## 7. Client-side storage requirements

| Mechanism | Responsibility |
|---|---|
| IndexedDB | Structured application data, including contacts, conversations, messages, media metadata, and offline operation queues |
| LocalStorage | Small, non-sensitive preferences only, such as selected theme |
| Cache API | Static application resources and explicitly selected runtime resources, managed by the Service Worker |
| Supabase | Backend persistence and synchronization |

- Do not store secrets, service-role keys, or sensitive authentication credentials in LocalStorage.
- Define data ownership and synchronization boundaries between local storage and Supabase.
- Offline queues must be designed for retry and conflict handling; do not silently overwrite conflicting data.

## 8. Service Worker and PWA requirements

- `service-worker.js` is the root Service Worker entry point and must be served from the application scope.
- Registration and lifecycle coordination are centralized.
- Cache logic is separated into focused modules under `src/core/service-worker/`.
- Responsibilities include precache, runtime cache, cache strategies, offline fallback, and old-cache cleanup.
- Cache names must be versioned.
- Cache only resources appropriate for offline use; do not indiscriminately cache private or user-specific API responses.
- The manifest and Service Worker paths must work under the GitHub Pages project-site base path.
- Service Worker module registration may use native module support; implementation must be verified against the supported browser baseline before coding.

## 9. Asset requirements

- `assets/` contains global branding, icons, images, fonts, and splash assets.
- Feature-specific assets belong under the owning feature's `assets/` directory.
- Reuse shared assets rather than copying duplicates.
- Prefer appropriately optimized formats such as SVG for vector artwork and WebP/AVIF for raster images when browser support and fallback requirements permit.
- Only stable application-shell assets should be precached by default.

## 10. Supabase integration requirements

- Supabase client initialization is isolated under `src/services/supabase/`.
- API adapters are isolated under `src/services/api/`.
- Synchronization orchestration is isolated under `src/services/sync/`.
- Feature business logic calls service/adaptor interfaces; UI components do not call Supabase directly.
- Public browser configuration must contain only values intended for public clients.
- Supabase service-role keys and other backend secrets must never be shipped to the browser.
- Database access must be protected by appropriate Row Level Security policies and server-side controls.

## 11. GitHub Pages compatibility

- The application must run as static files without a server-side runtime.
- All asset, module, manifest, and Service Worker URLs must account for the repository project-site base path; avoid assuming the site is hosted at domain root.
- Hash routing is the default route strategy.
- No build output directory is required for the no-bundler baseline; deployment must publish the intended static site root.
- GitHub Actions and Pages configuration are deployment concerns and must not be changed as part of this architecture document unless separately authorized.

## 12. Scope boundaries

This requirement defines architecture and repository organization only. It does not by itself authorize:
- implementation of WhatsApp screens or feature behavior;
- creation or modification of Supabase projects, tables, policies, functions, buckets, or secrets;
- changes to GitHub Pages settings, Actions permissions, workflows, secrets, or deployment configuration;
- addition of dependencies, frameworks, build tools, or authentication systems;
- production data migration or API calls.

Any such work requires its own explicit scope and approval.

## 13. Acceptance criteria

- The repository can host the application as static files on GitHub Pages.
- The entry point is a single `index.html`.
- JavaScript is organized as native ES Modules without a bundler.
- Navigation works with hash routes and browser Back/Forward.
- CSS supports light and dark themes using shared tokens.
- Feature modules are isolated from shared infrastructure.
- IndexedDB, LocalStorage, and Cache API have distinct documented responsibilities.
- Service Worker caching is modular, versioned, and compatible with the deployment base path.
- Supabase access is isolated behind service/adaptor modules.
- No backend secret is exposed in frontend assets.
- The application scope remains mobile-only.
