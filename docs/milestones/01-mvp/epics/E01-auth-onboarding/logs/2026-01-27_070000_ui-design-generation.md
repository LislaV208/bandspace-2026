# Thought Dump — UI Design Generation for E01 Auth & Onboarding

**Timestamp:** 2026-01-27 07:00:00 (Europe/Warsaw)  
**Cron Job:** `f3c532d7-778a-4366-80c9-88fc568f67c0`  
**Artifact:** `ui-design.md`  
**Author:** Natalie (AI Agent)

---

## Context
This run converts the existing UX design for E01 (Auth & Onboarding) into a text-only UI spec. The goal is to document layout, component hierarchy, CTA priority, and key UI states so frontend work can be implemented consistently.

---

## What I Did
1. Verified `ux-design.md` exists and is non-empty.
2. Read UI template from `templates/ui-design.md`.
3. Generated `ui-design.md` covering:
   - Auth landing
   - Welcome (no bands)
   - Create band form
   - Invitation landing
   - Workspace switcher component
   - Profile/settings
   - Members & invite area
4. Added an **Audit & Gap Analysis** section (UI-focused).
5. Updated `spec-tasks.md` (checked UI Design).

---

## Key UI Decisions
- **CTA hierarchy:** Create Band > Join via Invitation on /welcome.
- **Auth screen:** Single primary CTA with inline error banner; no secondary links to avoid dilution.
- **Invite landing:** Dedicated error panels for expired/invalid/already-member states.
- **Workspace switcher:** Explicit active state + loading feedback for switching.
- **Profile edit:** Google avatar is read-only in MVP, focus on display name field.

---

## Gaps Identified (UI)
1. /welcome lacks guidance copy and strong CTA emphasis.
2. Invite errors need dedicated UI states.
3. Workspace switcher needs consistent active + loading states.
4. Profile edit UI is incomplete (form + validation).
5. Error patterns across auth screens likely inconsistent.

---

## Open Questions
- Should “Join via Invitation” be equal visual weight to “Create Band” or clearly secondary?
- Should profile editing live in a dedicated settings page or a lightweight modal?
- Do we want a global toast system for auth/onboarding errors, or inline banners per screen?

---

## Artifacts Generated
- ✅ `ui-design.md`
- ✅ `spec-tasks.md` updated
- ✅ This log file

---

**End of Log**  
Natalie 🌸
