# WAPST Documentation Index & Governance

> **Document:** Documentation Index & Governance  
> **Version:** 1.0  
> **Status:** Active — governance baseline  
> **Repository:** `gantulu/wapst`  
> **Scope:** Documentation under `docs/`  
> **Last governance update:** 2026-11-29

This document is the entry point and governance reference for WAPST project documentation. It defines where to start, what each document governs, how conflicts are handled, and how requirement and implementation status must be represented.

This index does not replace the detailed requirements, architecture, API, database, security, deployment, or test documents. The consolidated [AI Engineering Master Prompt V1.1](AI_MASTER_PROMPT.md) is the single source for AI engineering roles and operating instructions; the legacy AI Role files are compatibility pointers.

## 1. How to use this documentation

Recommended reading order:

1. [Product Requirements Document](product/PRD.md) — product purpose and user-facing scope.
2. [Baseline Requirements](requirements/BASELINE.md) — locked project baseline and global constraints.
3. [Frontend Requirements](requirements/FRONTEND_REQUIREMENT.md) and [Responsive Design Specification](requirements/RESPONSIVE_DESIGN_SPECIFICATION.md) — frontend behavior and mobile-only layout.
4. [Backend Requirements](requirements/BACKEND_REQUIREMENT.md) — backend capabilities and constraints.
5. [System Architecture](architecture/SYSTEM_ARCHITECTURE.md) — system-level composition.
6. [Frontend Architecture](architecture/FRONTEND_ARCHITECTURE.md), [Backend Architecture](architecture/BACKEND_ARCHITECTURE.md), and [Data Flow](architecture/DATA_FLOW.md) — component and data-flow details.
7. [API Contract](api/API_CONTRACT.md), [Database Schema](database/DATABASE_SCHEMA.md), and [Security Architecture](security/SECURITY_ARCHITECTURE.md) — implementation contracts.
8. [Deployment Guide](deployment/GITHUB_PAGES.md), [Roadmap](implementation/ROADMAP.md), and [Release Blockers](implementation/RELEASE_BLOCKERS.md) — delivery and operational status.
9. [Test Plan](testing/TEST_PLAN.md) — verification strategy and evidence.
10. [WAPST Engineering Master Prompt V1.1](AI_MASTER_PROMPT.md) — single authoritative source for AI engineering roles, governance, security gates, workflow, and verification.
11. [Frontend AI Role](AI_ROLE.md) and [Backend AI Role](AI_ROLE_BACKEND.md) — non-normative compatibility pointers to the relevant Master Prompt sections.

For a focused task, read this index and then the relevant domain documents. Do not assume that reading an AI role document alone establishes product requirements or proves implementation status.

## 2. Project-wide governance rules

### 2.1 Product and layout baseline

WAPST is a **mobile-only** application.

- The supported product UX is a single-column mobile interface.
- A desktop two-pane layout is not an active product requirement.
- Desktop-specific sidebar sizing and desktop responsive layout must not be introduced as requirements unless a new, explicitly approved decision changes this baseline.
- The application shell uses a full-height layout: `html`, `body`, and the application root use 100% height; the root uses a flex column; the primary content region expands and owns its intended scrolling behavior.
- Detailed layout and viewport behavior belong in the frontend requirements and responsive design specification.

If an existing document still describes desktop + mobile as the target, treat that text as a known documentation conflict scheduled for correction in Documentation Correction V1.0 Phase 02. Do not silently reintroduce desktop scope.

### 2.2 Scope and security boundary

- The frontend is public and does not use login, registration, or Supabase Auth.
- Public frontend access does not imply public access to private business data or privileged operations.
- Meta credentials and Supabase service-role credentials must remain server-side and must never be embedded in frontend assets or committed to the repository.
- Sensitive message-sending operations remain disabled until an operator-access policy is explicitly approved and configured.
- Architecture and implementation must preserve the approved single-business, single-WABA, single-phone-number baseline unless explicitly changed.

Detailed controls and security decisions belong in [Security Architecture](security/SECURITY_ARCHITECTURE.md), [Backend Requirements](requirements/BACKEND_REQUIREMENT.md), and [Backend Architecture](architecture/BACKEND_ARCHITECTURE.md).

## 3. Document authority and conflict resolution

Documents have different responsibilities. A lower-level document must not silently override a higher-level approved decision.

| Order | Source | Authority |
|---|---|---|
| 1 | Explicitly approved and locked user decisions / requirement records | Highest authority for the decisions they cover |
| 2 | [PRD](product/PRD.md) | Product intent, actors, product scope, and user-facing outcomes |
| 3 | Approved requirement documents, including [Baseline](requirements/BASELINE.md) and domain requirements | Normative product and engineering requirements |
| 4 | Architecture documents | Technical design that must satisfy approved requirements |
| 5 | API, database, and security contracts | Detailed interface, persistence, and security behavior |
| 6 | Deployment and implementation documents | Delivery approach, implementation state, blockers, and verification records |
| 7 | Test plan and test evidence | Verification method and evidence; tests do not independently authorize scope changes |
| 8 | [AI Engineering Master Prompt](AI_MASTER_PROMPT.md) | Single source for AI engineering roles, workflow, security gates, and change governance; subordinate to approved product/domain requirements |
| 9 | [AI Role compatibility pointers](AI_ROLE.md, AI_ROLE_BACKEND.md) | Navigation-only pointers; no independent normative authority |
| 10 | README and this index | Navigation and governance summary; links and summaries do not replace source documents |

### Conflict handling

When two documents disagree:

1. Identify the exact conflicting statements and affected requirements.
2. Check whether an explicit approved and locked decision covers the subject.
3. Apply the authority order above only when the higher-authority source clearly resolves the conflict.
4. If authority or intent is unclear, mark the conflict as **Unresolved** and request a decision. Do not infer approval.
5. Update the authoritative source first, then update dependent documents in the same correction scope.
6. Record the resolution, affected files, and verification evidence in the relevant change record.

A document's location, filename, last-modified date, or AI-generated summary does not by itself give it higher authority.

## 4. Document lifecycle and implementation status

Use the following labels consistently. A status must be supported by an approval record or implementation/test evidence.

| Status | Meaning | Minimum evidence |
|---|---|---|
| Draft | Proposed content; not approved | Draft document or section |
| In Review | Awaiting review or decision | Review request or open decision |
| Approved | Requirement or document explicitly approved | Explicit approval / locked decision |
| Planned | Approved or accepted for future implementation; not yet implemented | Roadmap entry or approved implementation plan |
| Implemented | Code/configuration exists in the intended target | Repository or environment evidence |
| Verified | Implemented behavior passed its defined verification | Test result or reproducible verification record |
| Deprecated | Superseded and no longer active | Explicit replacement reference and deprecation note |

Rules:

- **Approved** does not mean **Implemented**.
- **Implemented** does not mean **Verified**.
- A successful workflow does not by itself prove that the live GitHub Pages site is correctly published.
- A migration file in the repository does not prove that the migration was applied to a remote database.
- A planned endpoint or feature must not be described as implemented.
- When evidence is missing, use **Unknown** or **Not Verified** in the relevant implementation record; do not guess.

Document lifecycle status and feature implementation status are separate concepts. A document can be approved while describing features that remain planned.

## 5. Document ownership and source of truth

| Document | Primary responsibility | Source-of-truth boundary |
|---|---|---|
| `AI_MASTER_PROMPT.md` | Consolidated frontend/backend AI roles, workflow, security gates, and engineering governance | Single source for AI operating instructions; subordinate to approved requirements; pending explicit acceptance while under review |
| `AI_ROLE.md` | Compatibility pointer to the frontend sections of the Master Prompt | No independent normative authority |
| `AI_ROLE_BACKEND.md` | Compatibility pointer to the backend sections of the Master Prompt | No independent normative authority |
| `product/PRD.md` | Product goals, user needs, and product scope | Product intent |
| `requirements/BASELINE.md` | Global project baseline and locked constraints | Global requirements |
| `requirements/FRONTEND_REQUIREMENT.md` | Frontend functional and technical requirements | Frontend requirements |
| `requirements/RESPONSIVE_DESIGN_SPECIFICATION.md` | Viewport, layout, and responsive behavior | Mobile-only layout specification |
| `requirements/DESIGN_SYSTEM_REQUIREMENT.md` | Design tokens, visual rules, and component design constraints | Design-system requirements |
| `requirements/BACKEND_REQUIREMENT.md` | Backend functional and non-functional requirements | Backend requirements |
| `architecture/SYSTEM_ARCHITECTURE.md` | Overall system boundaries and component composition | System architecture |
| `architecture/FRONTEND_ARCHITECTURE.md` | Frontend structure, runtime, and client responsibilities | Frontend technical design |
| `architecture/BACKEND_ARCHITECTURE.md` | Backend services, Edge Functions, and server responsibilities | Backend technical design |
| `architecture/DATA_FLOW.md` | Data movement and event flow across components | Data-flow design |
| `api/API_CONTRACT.md` | Endpoint, request/response, event, and error contracts | API interface contract |
| `database/DATABASE_SCHEMA.md` | Database entities, fields, constraints, relations, and policies | Human-readable schema reference; migration SQL is implementation source of truth |
| `security/SECURITY_ARCHITECTURE.md` | Threat boundaries, access control, secrets, and data protection | Security design and controls |
| `deployment/GITHUB_PAGES.md` | GitHub Pages build and publishing process | Deployment procedure and verified configuration state |
| `implementation/ROADMAP.md` | Planned phases and delivery progress | Delivery plan; not proof of implementation |
| `implementation/RELEASE_BLOCKERS.md` | Conditions preventing release or production readiness | Current release-readiness assessment |
| `implementation/FOUNDATION_CORRECTION_V1.md` | Foundation correction scope, decisions, and implementation record | Historical change and verification record |
| `testing/TEST_PLAN.md` | Test scope, scenarios, and verification expectations | Test strategy and evidence references |

## 6. Cross-document dependency map

| Change area | Primary document | Dependent documents to review |
|---|---|---|
| Product scope or user workflow | `product/PRD.md` | Baseline, frontend/backend requirements, system architecture, roadmap, tests |
| Global project constraint | `requirements/BASELINE.md` | Relevant domain requirements, architecture, AI roles, tests |
| Mobile layout or interaction | `requirements/FRONTEND_REQUIREMENT.md` and `requirements/RESPONSIVE_DESIGN_SPECIFICATION.md` | PRD, frontend architecture, design-system requirement, AI frontend role, tests |
| Visual tokens and components | `requirements/DESIGN_SYSTEM_REQUIREMENT.md` | Frontend requirement, frontend architecture, test plan |
| Backend capability | `requirements/BACKEND_REQUIREMENT.md` | Backend architecture, system architecture, API, database, security, roadmap, tests |
| API behavior | `api/API_CONTRACT.md` | Frontend/backend architecture, backend requirements, security, tests |
| Persistence model | Migration SQL and `database/DATABASE_SCHEMA.md` | Backend architecture, API contract, security, tests |
| Security or access policy | `security/SECURITY_ARCHITECTURE.md` | Backend requirements, backend architecture, API contract, database, tests |
| Pages build or publishing | `deployment/GITHUB_PAGES.md` | README, workflow implementation, roadmap, release blockers |
| Implementation or release status | Relevant implementation record | Roadmap, release blockers, deployment, test plan, index |

A change that affects multiple domains must update all dependent documents or explicitly record why a dependent document is unchanged.

## 7. Change control and versioning

For documentation changes:

1. Identify the approved requirement or decision that authorizes the change.
2. Define the phase scope and exact files before editing.
3. Preserve unrelated decisions and historical records.
4. Use stable requirement IDs where available; do not reuse an ID for a different requirement.
5. Update dependent documents when a source contract changes.
6. Distinguish normative requirements from recommendations, examples, and implementation notes.
7. Add or update a change record when a change affects approved scope, architecture, API, database, security, deployment, or release status.
8. Validate links, paths, terminology, status labels, and cross-document consistency.
9. Report changed files, commit reference, validation results, and unresolved issues.

Use semantic document versions:

- **Major:** approved scope, architecture, or contract changes that are not backward-compatible.
- **Minor:** additive or materially expanded requirements/contracts that preserve existing approved behavior.
- **Patch:** clarification, typo, link, or non-semantic correction.

Do not change a document's approval status merely by editing it. Approval requires an explicit review decision.

## 8. Documentation Correction V1.0 tracking

This index is the Phase 01 governance deliverable. The remaining correction work is tracked separately:

| ID | Workstream | Planned phase | Status |
|---|---|---:|---|
| DOC-01 | Documentation Governance & Index | 01 | Implemented; read-back verification passed |
| DOC-02 | Requirement Consistency, including mobile-only alignment | 02 | Implemented; read-back verification passed |
| DOC-03 | API Contract Completeness | 03 | Implemented; read-back verification pending |
| DOC-04 | Architecture and implementation-status classification | 03 | Implemented; read-back verification pending |
| DOC-05 | PWA foundation vs offline data architecture scope | 03 | Implemented; read-back verification pending |
| DOC-06 | Deployment verification documentation | 05 | Planned |
| DOC-07 | Database schema completeness | 04 | Planned |
| DOC-08 | Requirement and implementation traceability | 05 | Planned |

The phase tracking above records the approved correction plan. It does not claim that the remaining workstreams have been implemented.

## 9. Phase 01 change record

- **Change:** Add the documentation index and governance baseline.
- **File added:** `docs/DOCUMENTATION_INDEX.md`.
- **Scope:** Documentation governance only.
- **Product decision reflected:** Mobile-only.
- **Source code, Supabase, GitHub Pages settings, and deployment:** Not changed by this phase.
- **Verification:** To be recorded after repository write and read-back validation.


## 10. Phase 02 change record

- **Change:** Align the product and frontend requirements to the approved mobile-only scope.
- **Files updated:**
  - `docs/requirements/BASELINE.md`
  - `docs/requirements/FRONTEND_REQUIREMENT.md`
  - `docs/requirements/RESPONSIVE_DESIGN_SPECIFICATION.md`
  - `docs/product/PRD.md`
  - `docs/AI_ROLE.md`
  - `docs/DOCUMENTATION_INDEX.md`
- **Product decision applied:** Mobile-only, single-column navigation and conversation flow.
- **Desktop two-pane layout:** Not an active product requirement.
- **Source code, Supabase, GitHub Pages settings, and deployment:** Not changed.
- **Verification:** Updated documents were fetched back from `main`; mobile-only and single-column requirements were confirmed. No automated application tests were run because this phase changes documentation only.


## 11. Phase 03 change record

- **Change:** Align frontend/backend/system architecture, data-flow documentation, and the API contract with the current repository implementation.
- **Files updated:**
  - `docs/architecture/FRONTEND_ARCHITECTURE.md`
  - `docs/architecture/BACKEND_ARCHITECTURE.md`
  - `docs/architecture/SYSTEM_ARCHITECTURE.md`
  - `docs/architecture/DATA_FLOW.md`
  - `docs/api/API_CONTRACT.md`
  - `docs/AI_ROLE_BACKEND.md`
  - `docs/DOCUMENTATION_INDEX.md`
- **Key clarifications:** frontend source is under `public/`; current frontend is preview-only; webhook is a signed raw-event receipt/deduplication foundation; `send-message` remains fail-closed; private APIs, normalization, private Storage/Realtime access, and IndexedDB data synchronization are not implemented.
- **PWA boundary:** static app-shell caching is distinguished from offline business-data storage and synchronization.
- **Source code, SQL migrations, Supabase remote configuration/secrets, GitHub Pages settings, and deployment:** Not changed by this phase.
- **Verification:** Read-back verification is pending. No application tests or deployment were run because this phase changes documentation only.


## 12. Master Prompt V1.1 consolidation record

- **Change:** Consolidate the frontend and backend AI role instructions into one engineering master prompt.
- **Primary document:** `AI_MASTER_PROMPT.md` — Version 1.1.
- **Review correction:** REV-01 through REV-05 applied on the same feature branch; final acceptance remains pending explicit user decision.
- **Compatibility files:** `AI_ROLE.md` and `AI_ROLE_BACKEND.md` remain as pointers to the relevant sections of the Master Prompt.
- **Governance requirements:** MP-01 through MP-07 are incorporated.
- **Authority:** Explicitly approved user decisions and approved product/domain requirements remain higher authority for the decisions they cover.
- **Scope:** Documentation only. No application source, SQL migrations, Edge Functions, Supabase remote configuration, GitHub Actions, Pages configuration, or deployment changes are included.
- **Verification:** Record repository read-back, link, content, and scope checks in the implementation report for this change.
