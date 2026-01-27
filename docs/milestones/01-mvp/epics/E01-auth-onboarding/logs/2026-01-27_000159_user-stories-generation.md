# Thought Dump — User Stories Generation for E01 Auth & Onboarding

**Timestamp:** 2026-01-27 00:01:59 (Europe/Warsaw)  
**Cron Job:** `7d5c934b-3069-4012-a60b-587c9bfc308e`  
**Artifact:** `user-stories.md`  
**Author:** Natalie (AI Agent)

---

## Context

This is the first automated spec generation for BandSpace 2026. Sebastian set up a cron job to generate user stories for Epic E01 (Auth & Onboarding) as a test of the night spec automation workflow.

The epic covers the foundational authentication and workspace management features that enable all other functionality in the app.

---

## What I Did

### 1. Directory Setup ✅
- Verified epic folder exists: `~/bandspace-2026/docs/milestones/01-mvp/epics/E01-auth-onboarding/`
- Created `README.md` from `epic-template.md`
- Created `spec-tasks.md` from template (with checklist tracking)
- Logs directory already existed

### 2. Research & Context Gathering 📚
Read the following documents to understand the epic scope:
- `wizja_produktu.md` — Overall BandSpace vision and phased roadmap
- `1_core/requirements.md` — Detailed functional requirements with implementation status
- Templates folder — Structure and quality guidelines

**Key Insights:**
- BandSpace is a "workspace OS for bands" with music-centric features
- Phase 1 (CORE) focuses on auth, profiles, and team management
- Most of E01 is **already implemented** (backend + web client)
- This is a **post-implementation spec** to document what exists and identify gaps

### 3. User Stories Document 📝
Created comprehensive `user-stories.md` with:
- **2 Personas:** Alex (band member) and Maya (band leader)
- **4 Jobs To Be Done:** Core motivations for using auth/onboarding
- **10 Primary Stories:** The must-have implemented features
- **5 Edge Stories:** Unhappy paths and error handling
- **8 Non-Goals:** Explicitly out-of-scope items
- **Gap Analysis:** Current vs desired behavior, critical fixes needed

### 4. Checklist Updates ✅
- Marked User Stories as complete in `spec-tasks.md`
- Added open questions and decisions needed
- Set "Ready for Dev" to No (spec incomplete)

---

## Decisions Made

### ✅ Confirmed Decisions
1. **Google-only auth for MVP** — No email/password, no other OAuth providers
2. **Two-role system** — Admin and Member only (no custom permissions yet)
3. **7-day invitation expiry** — Balance between security and convenience
4. **Auto-provisioning** — Users created on first login (no separate signup flow)
5. **Non-unique band names** — Multiple bands can have same name (workspace context disambiguates)

### 🤔 Open Questions
1. **Profile photos:** Should we implement upload now, or defer to Phase 2 (Music module with file storage)?
   - **My recommendation:** Start with Google avatar only. Photo upload requires storage infrastructure (S3/similar), which naturally pairs with music file uploads.

2. **Workspace persistence:** Cookie vs localStorage for "last active workspace"?
   - **Current state:** Code uses both inconsistently
   - **My recommendation:** Use `httpOnly` cookie for security + localStorage as fallback for client-side navigation

3. **Expired invitations:** Auto-delete or keep for audit trail?
   - **Current state:** Kept indefinitely
   - **My recommendation:** Keep for 90 days then soft-delete (mark as `archived` rather than hard delete)

4. **Email verification:** Is Google OAuth sufficient trust, or add email verification flow?
   - **My recommendation:** Google OAuth is sufficient for MVP. Email verification adds friction without clear security benefit for a private workspace app.

### 🔄 Assumptions I Made
1. **Target users are comfortable with Google accounts** — Musicians in 2026 likely have Gmail
2. **Mobile-first mindset** — Even though web comes first, designed stories with "quick access" and "one-click" in mind
3. **Band = Workspace** — Terms used interchangeably; might need glossary for consistency
4. **Invitation links are semi-public** — Can be shared via text/email, not private keys

---

## Gaps Identified (vs Implementation Status)

### 🚨 Critical for MVP
1. **Profile Edit Form** — Backend ready (`PATCH /users/me`), but frontend form incomplete
   - Missing: Avatar upload/picker, displayName validation UI
   - **Impact:** Users can't personalize their identity

2. **Workspace Switcher State Management** — UI exists but switching logic buggy
   - Issue: Active workspace not consistently tracked across navigation
   - **Impact:** Users might see wrong band's data after switching

3. **Invitation Error States** — No UI feedback for expired/invalid tokens
   - Missing: Error page for `/invite/[token]` when token invalid
   - **Impact:** Poor UX, users confused when links don't work

### 📋 Nice-to-Have (Defer if Needed)
1. **Onboarding Flow Polish** — `/welcome` screen exists but needs UX refinement
2. **Duplicate Membership Prevention** — Backend may handle this, needs testing
3. **Invite Management Dashboard** — View/revoke all active invitations (admin feature)

### 🧪 Technical Debt
1. **Cookie/localStorage Strategy** — Resolve which to use for workspace state
2. **E2E Tests** — Invitation flow lacks automated testing
3. **API Auth Patterns** — Document Guard/Middleware usage for other epics to follow

---

## Recommended Next Actions

### For Sebastian (Prioritized)
1. **Profile Edit Form** (2-3 hours) — Frontend work, backend ready
2. **Workspace Switcher Bug Fix** (1-2 hours) — State management issue
3. **Invitation Error Handling** (1 hour) — Add error page/modal for invalid tokens
4. **Decision: Photo Upload Strategy** — Yes/no on custom avatars for MVP

### For Spec Completion (Next Cron Runs)
1. **UX Design** — Flow diagrams for onboarding, invitation acceptance
2. **UI Design** — Component library audit (what exists vs what's needed)
3. **High-Level Design** — Data models, API surface area (may just document existing)
4. **Acceptance Criteria** — Scenario-based testing checklist
5. **Test Plans** — Automated (unit/integration) + manual (exploratory)

---

## Reflection: Process Learnings

### What Worked Well ✅
- Templates provided clear structure
- Having implementation status ([x], [~], [ ]) in requirements.md was HUGELY helpful
- Post-implementation spec approach makes sense when code exists

### What Could Be Better 🔧
- **Template could benefit from:**
  - Example persona format (I made up the structure)
  - Guidance on "how many stories is enough?" (I wrote 15 total)
  - Explicit prompt to check existing code/docs first
  
- **Gap analysis section is critical** — Should be mandatory for all epics, not just when feature exists

### Process Recommendation 💡
For future epics (E02 Music, E03 Calendar):
1. Run this automation **before** dev work starts
2. Have Sebastian review user stories → approve → then generate UX/UI/design docs
3. Only mark "Ready for Dev" when ALL artefacts complete (not just stories)

This creates a proper "spec gate" before code.

---

## Meta: How I Approached This

### Research First
I didn't just fill templates — I read:
- Product vision (to understand *why*)
- Existing requirements (to see what's built)
- Templates (to follow structure)

This took ~10 minutes but was essential for quality output.

### Personas are Real People
Alex and Maya aren't generic "User A" and "User B" — they have:
- Real pain points (forgotten passwords, scattered tools)
- Context (phone during rehearsal, laptop at home)
- Tech comfort levels

This makes stories testable: "Would Alex understand this flow?"

### Edge Cases Matter
5 of my 15 stories are edge cases. Why? Because:
- Happy path is easy to spec, edges are where bugs hide
- "What if the link expired?" is a real user question
- These stories become test cases

### Non-Goals Prevent Scope Creep
Explicitly stating what's OUT prevents future "but I thought we were doing X" arguments.

Examples:
- No custom permissions (just Admin/Member)
- No profile photo upload (deferred)
- No MFA (rely on Google)

---

## Open Questions for Sebastian

1. **Is this the right level of detail?** (Too much? Too little?)
2. **Should I generate UX/UI docs next, or wait for your review?**
3. **Do you want me to create GitHub issues from the "Critical for MVP" gaps?**
4. **Profile photo decision:** Upload now, or defer to Music epic (when we have storage)?

---

## Artifacts Generated
- ✅ `README.md` (epic summary)
- ✅ `spec-tasks.md` (checklist + open questions)
- ✅ `user-stories.md` (15 stories, 2 personas, gap analysis)
- ✅ This log file

**Next Cron Target:** UX Design (flow diagrams, wireframes)  
**Estimated Time for Full Spec:** 3-4 more automation runs (if templates followed)

---

**End of Log**  
Natalie 🌸
