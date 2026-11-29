# WAPST Implementation Roadmap V1.0

Approved and locked. Execution baseline: Vanilla JavaScript + PWA. Target branch: main.

| Stage | Name | Delivery status |
|---|---|---|
| 00 | Repository & Environment Foundation | Repository scaffold implemented; external settings not reconfigured |
| 01 | Product & Technical Requirements | Baseline docs created; detailed API/security decisions remain |
| 02 | System Architecture & API Contract | Initial architecture/contract documented; operator authorization gate open |
| 03 | Frontend Foundation | Vanilla JS conversation list, chat preview, local-only composer, contact CRUD, theme/settings implemented; browser QA pending |
| 04 | Backend Foundation | Migration and function config source created; remote migration not applied |
| 05 | Meta WhatsApp Cloud API Integration | Webhook verification/receipt foundation created; normalization and outbound send blocked |
| 06 | Frontend-Backend Integration | Not complete; no authorized private-data API contract |
| 07 | PWA & Offline Capability | Versioned scope-isolated Service Worker and app-shell cache implemented; browser lifecycle/offline QA pending; IndexedDB sync not implemented |
| 08 | Testing & Security Verification | Repository validation and regression tests pass; browser/backend tests pending |
| 09 | Deployment & Release | Workflow deploy succeeded and public/ artifact inspection passed; actual Pages source and live-site isolation remain unverified because branch-based Pages build also ran |
| 10 | Post-Release & Maintenance | Not started |

A stage is not production-complete merely because its files exist. See RELEASE_BLOCKERS.md and GITHUB_PAGES.md.
