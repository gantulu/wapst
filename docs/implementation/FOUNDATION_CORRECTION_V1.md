# Foundation Correction V1.0

## Approved scope
- SW / F-01: Service Worker cache isolation, explicit app-shell handling, API exclusion, and regression coverage.
- ZG / F-02: bidirectional zoom detection, fallback heuristic, overlay, and browser recovery shortcut.
- DEP / F-03: isolate public deployment files in public/ and upload only that directory.
- DOC / F-08: align deployment, roadmap, release-blocker, and test documentation with actual repository behavior.

## Implementation decisions
- Cache namespace includes the Service Worker scope path to avoid deleting cache entries belonging to other applications on the same origin.
- Only WAPST cache names are eligible for activation cleanup; the previously used wapst-shell-v1 cache is treated as the known legacy WAPST cache.
- Navigation is network-first with the cached app-shell as offline fallback. Static same-origin in-scope assets are cache-first and successful basic responses may be cached.
- API paths for Functions, REST, Storage, Realtime, and generic API routes bypass Service Worker caching.
- Zoom Guard compares VisualViewport scale to the normal scale in both directions. If VisualViewport is unavailable, devicePixelRatio change is used as a heuristic. Ctrl/Cmd+0 is intentionally not blocked.
- public/ contains runtime website files only. Repository docs, tests, Supabase source, and workflow files remain outside it.
- GitHub Pages workflow uploads public/ only. GitHub Pages publishing source is an external repository setting and is not changed by this implementation.

## Verification status
Automated checks are defined in tests/frontend. Browser lifecycle, zoom behavior, artifact inspection, Pages source configuration, and live-site verification must be completed after the commit.

## Known limitations
- Browser/OS zoom cannot be universally disabled or reliably normalized by a web application.
- Device-pixel-ratio fallback is heuristic and can be affected by display/OS scaling changes.
- Pages deployment isolation is not live until the repository Pages publishing source is configured for GitHub Actions and the new artifact is verified.
- No Supabase or Meta configuration, credentials, deployment, or database changes are included.
