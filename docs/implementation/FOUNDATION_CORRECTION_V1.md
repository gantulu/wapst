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
- Zoom Guard compares VisualViewport scale and devicePixelRatio against their normal baselines. Either signal can detect zoom-in or zoom-out; devicePixelRatio is a heuristic and can also change because of display/OS scaling. Ctrl/Cmd+0 is intentionally not blocked.
- public/ contains runtime website files only. Repository docs, tests, Supabase source, and workflow files remain outside it.
- GitHub Pages workflow uploads public/ only. GitHub Pages publishing source is an external repository setting and is not changed by this implementation.

## Verification record
- Commit d81c2d006e040cd175b1dae948ef6ca1e09b5384 contains the initial Foundation Correction implementation and passing automated checks.
- GitHub Actions validation passed: manifest, frontend JavaScript syntax, repository tests, and public-directory boundary.
- GitHub Pages workflow run 46167692054 completed successfully.
- Artifact github-pages (ID 15272222996) was downloaded and inspected; it contains only the runtime website files from public/.
- GitHub-generated branch Pages build run 46167691345 also completed successfully. Because the last user-confirmed Pages setting was branch main / root, actual live publishing source must still be confirmed.
- The additional zoom signal hardening is covered by regression tests in the current branch; the latest run must pass before acceptance.
- Browser lifecycle, real-device zoom behavior, offline navigation, and published live-site rendering remain pending.

## Known limitations
- Browser/OS zoom cannot be universally disabled or reliably normalized by a web application.
- Device-pixel-ratio detection is heuristic and can be affected by display/OS scaling changes.
- Pages deployment isolation is not live-verified until the repository Pages publishing source is confirmed as GitHub Actions and the published URL is checked.
- No Supabase or Meta configuration, credentials, deployment, or database changes are included.
