# Spec Tasks Checklist — E01 Auth & Onboarding

> Purpose: Track completion of required spec artefacts before dev tasks are created.

## How to Use
- One checkbox per artefact below.
- Link each artefact file once created.
- Add **Open Questions** and **Decisions Needed** here so they don't get lost.
- Mark **Ready for Dev** only when all required artefacts are done.

## Checklist
- [x] User Stories ([`user-stories.md`](./user-stories.md)) ✅ Generated 2026-01-27 00:00
- [x] UX Design ([`ux-design.md`](./ux-design.md)) ✅ Generated 2026-01-27 06:24
- [x] UI Design ([`ui-design.md`](./ui-design.md)) ✅ Generated 2026-01-27 07:00
- [x] High‑Level Design ([`high-level-design.md`](./high-level-design.md)) ✅ Generated 2026-01-27 08:00
- [x] Low‑Level Design ([`low-level-design.md`](./low-level-design.md)) ✅ Generated 2026-01-27 09:33
- [x] Acceptance Criteria ([`acceptance-criteria.md`](./acceptance-criteria.md)) ✅ Generated 2026-01-27 10:00
- [x] Automated Test Plan ([`test-plan-automated.md`](./test-plan-automated.md)) ✅ Generated 2026-01-27 10:07
- [x] Manual Test Plan ([`test-plan-manual.md`](./test-plan-manual.md)) ✅ Generated 2026-01-27 10:08

## Open Questions
- Should we support additional OAuth providers (GitHub, Microsoft) in future iterations?
- Do we need email verification flow, or is Google OAuth sufficient trust?

## Decisions Needed (Owner)
- **Profile Photos:** Should we implement upload functionality now, or start with Google avatar + preset library? (Owner: Sebastian)
- **Invitation Flow:** Should expired invitations be auto-deleted or kept for audit? Currently kept indefinitely. (Owner: Sebastian)
- **Token Lifecycle:** Use **silent refresh** on 401 (Owner: Sebastian) ✅
- **Active Band Persistence:** **localStorage** as single source of truth (Owner: Sebastian) ✅
- **Invite UX copy/CTA (confirmed)** ✅
  - **already_member:** “Już jesteś członkiem.” → CTA: “Przejdź do bandu”
  - **expired:** “Zaproszenie wygasło.” → CTA: “Poproś o nowe zaproszenie”
  - **invalid:** “Nieprawidłowe zaproszenie.” → CTA: “Wróć do logowania”

## UI Decisions (Confirmed)
- **Welcome CTAs:** “Create Band” is primary; “Join via Invitation” is clearly secondary.
- **Profile Editing (MVP):** Lightweight modal in settings/profile, not a full page.
- **Error Pattern:** Inline banner per screen; toast reserved for global/system errors.

## Ready for Dev
- [x] Yes (all artefacts complete)
- [ ] No (pending decisions)
