# User Stories — E01 Auth & Onboarding

**Epic:** E01 Auth & Onboarding  
**Generated:** 2026-01-27 00:00 (Europe/Warsaw)  
**Status:** ✅ Core implementation exists, spec being documented

---

## Personas

### Primary: The Band Member (Alex)
- **Role:** Musician in 2-3 active projects (main band + side projects)
- **Tech Comfort:** Medium — comfortable with Spotify, Google Drive, Discord
- **Pain Points:** 
  - Forgets passwords, prefers social login
  - Frustrated by scattered tools (files on Drive, chats on Messenger)
  - Needs quick access without friction
- **Context:** Usually accessing on phone during rehearsal breaks or on laptop at home

### Secondary: The Band Leader (Maya)
- **Role:** Bandleader/organizer, manages booking and logistics
- **Tech Comfort:** Medium-high — uses project management tools for day job
- **Pain Points:**
  - Needs to invite new members quickly (session musicians, subs)
  - Wants control over who has access
  - Concerned about data privacy (contract docs, financial info)
- **Context:** Desktop-heavy workflow, but checks mobile frequently

---

## Jobs To Be Done

1. **When** I want to access my band's workspace, **I want to** log in with one click using my existing Google account, **so I can** skip creating yet another password I'll forget.

2. **When** I join a new band or start a solo project, **I want to** create a dedicated workspace in seconds, **so I can** immediately start organizing our materials.

3. **When** we recruit a new member, **I want to** send them a simple invitation link, **so they can** join without me manually configuring their access.

4. **When** I work with multiple bands, **I want to** quickly switch between their workspaces, **so I can** keep their materials separate and avoid confusion.

---

## Primary Stories (Must-Have)

### Authentication

**US-E01-01: Google Sign-In**  
**As a** new or returning user,  
**I can** log in using my Google account,  
**so that** I have secure, passwordless access without creating another credential.

**Success Criteria:**
- Single-click Google OAuth flow
- Auto-provisioning: First login creates user record automatically
- Profile data (name, photo) synced from Google on account creation
- Session persists across browser sessions (cookie-based for SSR support)

---

**US-E01-02: First-Time Onboarding**  
**As a** newly registered user with no bands,  
**I am** automatically directed to a welcome/onboarding screen,  
**so that** I understand my next steps and can create or join a workspace immediately.

**Success Criteria:**
- Redirect to `/welcome` after first successful login
- Clear CTAs: "Create Your First Band" and "Join via Invitation Link"
- No dead-end experience (user always has a path forward)

---

### Profile Management

**US-E01-03: View My Profile**  
**As a** logged-in user,  
**I can** see my current display name and avatar,  
**so that** I know what other band members see.

**Success Criteria:**
- Profile accessible from user menu/settings
- Displays current `displayName` and `photoURL`

---

**US-E01-04: Edit My Display Name**  
**As a** user,  
**I can** change my display name,  
**so that** I can use a nickname or stage name instead of my real name.

**Success Criteria:**
- Editable text field (non-empty validation)
- Changes reflected immediately across all workspaces
- API: `PATCH /users/me` with `displayName`

---

### Workspace (Band) Management

**US-E01-05: Create a Band Workspace**  
**As a** user (new or experienced),  
**I can** create a new band workspace by providing a name,  
**so that** I have a dedicated, isolated space for that project.

**Success Criteria:**
- Form accepts band name (required field)
- Transactional creation: Band + Membership (Admin role) created together
- Creator automatically becomes Admin
- Redirect to new band's dashboard after creation
- API: `POST /bands`

---

**US-E01-06: View My Bands**  
**As a** user belonging to multiple bands,  
**I can** see a list of all bands I'm a member of,  
**so that** I can choose which workspace to enter.

**Success Criteria:**
- List shows band names (and optionally avatars/logos)
- Accessible from main nav or workspace switcher
- API: `GET /users/me` returns `memberships` array

---

**US-E01-07: Switch Between Bands**  
**As a** musician working in multiple projects,  
**I can** switch my active workspace without logging out,  
**so that** I can efficiently manage different bands in one session.

**Success Criteria:**
- Workspace switcher component in sidebar/header
- Switching updates active context and refreshes view
- Last active band remembered (cookie/localStorage)
- All data filtered by active `bandId`

---

### Team Collaboration

**US-E01-08: View Band Members**  
**As a** band member,  
**I can** see a list of everyone in my band with their roles,  
**so that** I know who has access and what permissions they have.

**Success Criteria:**
- Band detail page includes members list
- Shows avatar, display name, and role (Admin/Member)
- Only band members can view this list
- API: `GET /bands/:bandId` includes `members`

---

**US-E01-09: Generate Invitation Link (Admin)**  
**As a** band admin,  
**I can** generate a shareable invitation link,  
**so that** I can easily onboard new members without manual setup.

**Success Criteria:**
- Button/action in band settings or members view
- Generates unique, time-limited token (7-day expiry)
- Link is copyable to clipboard
- Shows expiration countdown and usage count
- API: `POST /bands/:bandId/invitations`

---

**US-E01-10: Join Band via Invitation**  
**As a** user (new or existing) with an invitation link,  
**I can** accept the invitation after logging in,  
**so that** I'm added to the band without admin intervention.

**Success Criteria:**
- Public landing page shows band name and "Join" CTA
- Enforces authentication (redirects to login if anonymous)
- Validates token (checks expiry, existence)
- Adds user as Member upon acceptance
- Increments invitation usage counter
- Redirects to band dashboard after success
- API: `GET /invitations/:token`, `POST /invitations/:token/accept`

---

## Alternative / Edge Stories (Unhappy Paths)

**US-E01-11: Expired/Invalid Invitation**  
**As a** user clicking an old or invalid invitation link,  
**I should** see a clear error message,  
**so that** I know the link won't work and can request a new one.

**Edge Conditions:**
- Token expired (>7 days old)
- Token doesn't exist (typo/deleted)
- Band was deleted after invitation sent

---

**US-E01-12: Already a Member (Re-invitation)**  
**As a** user who is already in a band,  
**if I** click an invitation link for that same band,  
**I should** be notified I'm already a member (not re-added),  
**so that** I don't create duplicate memberships.

---

**US-E01-13: Non-Admin Tries to Invite**  
**As a** regular member (non-admin),  
**I should not** have access to invitation generation,  
**so that** only authorized users can control membership.

**Validation:**
- UI hides/disables invite button for non-admins
- API returns 403 Forbidden if non-admin attempts `POST /bands/:bandId/invitations`

---

**US-E01-14: Profile Edit with Invalid Data**  
**As a** user trying to save profile changes,  
**if I** submit empty display name or malformed avatar URL,  
**I should** see validation errors,  
**so that** my profile remains valid.

---

**US-E01-15: Create Band with Duplicate Name**  
**As a** user creating a band,  
**if I** choose a name that already exists within my scope,  
**I should** still be able to create it (names are not globally unique),  
**so that** multiple bands can have common names like "The Project."

**Note:** Band names are not enforced as unique. Disambiguation happens via workspace context.

---

## Non-Goals (Explicitly Out of Scope for E01)

- **Email/password authentication** — Only Google OAuth in MVP
- **Social features** — No public profiles, discovery, or social graph
- **Permission granularity** — Only Admin/Member roles; no custom permissions
- **Multi-factor authentication** — Relies on Google's security
- **Invite management dashboard** — No UI for viewing/revoking all invitations (could be future enhancement)
- **Profile photo upload** — Uses Google avatar; custom upload deferred to later epic
- **Band deletion** — Not in scope for E01 (would be in Admin/Settings epic)
- **Audit logs** — No tracking of who joined when (beyond invitation usage count)

---

## Current Behavior vs Desired Behavior

### Context
This epic's functionality is **largely implemented** in the current codebase (backend + web client). This document serves as **post-implementation specification** to formalize user stories and establish baseline for future enhancements.

### Current Behavior
✅ **What Works:**
- Google OAuth flow (Firebase Auth)
- Auto-provisioning of user accounts
- Profile sync from Google (name, photo)
- Band creation with admin membership
- Workspace switching (partial)
- Member list view
- Invitation link generation (7-day expiry)
- Invitation acceptance flow
- Basic role checks (Admin vs Member)

⚠️ **Partially Implemented:**
- Profile editing UI (backend ready, frontend form incomplete)
- Workspace switcher component (UI exists, switching logic needs polish)
- Cookie/localStorage strategy inconsistency

❌ **Missing:**
- Onboarding flow polish (`/welcome` screen needs UX refinement)
- Expired invitation UI feedback
- Duplicate membership prevention (backend logic may exist, needs testing)
- Profile photo upload (intentionally deferred)

### Desired Behavior
All primary stories (US-E01-01 through US-E01-10) should be **fully functional with polished UX**:
- Smooth onboarding for first-time users
- Consistent workspace switching experience
- Clear invitation expiry/error handling
- Complete profile editing functionality

### Gap Analysis
**Critical for MVP Launch:**
1. Profile edit form completion (high priority)
2. Workspace switcher state management (medium-high)
3. Invitation error states (medium)

**Can Launch Without:**
- Profile photo upload (use Google avatar)
- Advanced invitation management
- Audit/analytics

**Technical Debt to Address:**
- Resolve cookie vs localStorage strategy for active workspace
- Add E2E tests for invitation flow
- Document API authentication patterns for other epics

---

## Next Steps
1. ✅ User Stories documented
2. 🔄 Create UX Design artifact (flow diagrams, wireframes)
3. 🔄 Create UI Design artifact (component specs, design tokens)
4. 🔄 High-Level Design (architecture, data models — may reference existing implementation)
5. 🔄 Acceptance Criteria (detailed scenarios for QA)
6. 🔄 Test Plans (automated + manual)
7. 🔄 Dev Tasks (break down remaining work: profile edit, workspace switcher polish, error handling)
