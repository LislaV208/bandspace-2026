# High‑Level Design — E01 Auth & Onboarding

> Architecture-level view of the auth + onboarding epic. Focuses on participating systems, interactions, and boundaries (no file-level detail).

## Scope & Boundaries
- **In scope:**
  - Google OAuth login (via Firebase Auth)
  - First-time onboarding flow (`/welcome`), create band, join via invitation
  - Workspace switching + persistence of active band
  - Basic profile editing (display name)
  - Invitation generation + acceptance flow
- **Out of scope:**
  - Email/password auth, MFA
  - Profile photo upload (use Google avatar)
  - Invite management dashboard (listing/revoking)
  - Band deletion, audit logs
  - Non-Google OAuth providers (future)

## Components
- **Frontend (Next.js App Router)**
  - Auth landing, welcome, invitation landing, profile/settings, members UI
  - Workspace switcher component
  - Local persistence for last active workspace (cookie/localStorage)
- **Auth Provider**
  - Google OAuth via **Firebase Auth** (client SDK)
  - Provides ID token for API requests
- **Backend API (NestJS)**
  - User provisioning (first login)
  - Band creation + membership
  - Invitations: create, validate, accept
  - Profile update (`PATCH /users/me`)
- **Data Layer (PostgreSQL via Prisma)**
  - Users, Bands, Memberships, Invitations

## Data Flow
1. **Sign-in**
   1. User clicks “Continue with Google” → Firebase Auth OAuth flow.
   2. Client receives Firebase ID token.
   3. Client calls backend with ID token; backend validates token, provisions user if first login.
2. **Post-auth routing**
   1. Backend returns user + memberships.
   2. Client checks memberships:
      - none → route `/welcome`
      - has bands → route to last active band (or picker if missing)
3. **Create band**
   1. User submits band name.
   2. Backend creates Band + Admin membership transactionally.
   3. Client navigates to band dashboard; active band persisted.
4. **Invitation join**
   1. User opens `/invite/:token`.
   2. If unauthenticated → login → return to invite page.
   3. Client validates token (`GET /invitations/:token`).
   4. User accepts → `POST /invitations/:token/accept`.
   5. Membership created; redirect to band dashboard.
5. **Workspace switch**
   1. User selects band in switcher.
   2. Client updates active context + persistence storage.
   3. Data refetch scoped by new `bandId`.
6. **Profile update**
   1. User edits display name → `PATCH /users/me`.
   2. Backend updates user; client refreshes local profile state.

## Integrations
- **Firebase Auth (Google OAuth)** — ID token issuance and identity verification.
- **Backend REST API** — `/users/me`, `/bands`, `/invitations` endpoints.
- **Storage** — browser cookie/localStorage for last active band.

## Dependencies
- Existing **Auth guard** and user provisioning in backend.
- Band/membership models and relation constraints.
- Invitation token logic + expiry enforcement (7-day default).
- Frontend global state (auth/session, active band, profile).

## Non‑Functional Requirements
- **Security:**
  - Validate Firebase ID tokens server-side for every authenticated call.
  - Restrict invitation creation to Admins (403 on violation).
- **Reliability:**
  - Transactional creation for Band + Membership.
  - Invitation acceptance idempotency (handle already-member case).
- **UX consistency:**
  - Predictable routing after login.
  - Clear error states for expired/invalid invitations and auth failures.
- **Performance:**
  - Avoid double-fetching user/memberships after login.
  - Cache membership list in client state.

## Open Decisions / Risks
- **Active workspace persistence:** **decided** → localStorage as single source of truth for MVP (no multi-band switching).
- **Token lifecycle:** **decided** → implement silent refresh on 401 (avoid forced re-login where possible).
- **Invite UX edge cases:** behavior when user already belongs to another band and opens `/invite/:token` (prompt to switch? confirmation?).
- **Invite API contract:** specify `GET /invitations/:token` + `POST /invitations/:token/accept` statuses/payloads (incl. idempotent accept).
- **Abuse protection:** rate-limit invitation creation (per band/admin) and error messaging.
- **Active band source:** clarify whether active band comes from `/users/me` or separate endpoint.

## Recommendations
1. **Unify persistence** (single storage + rationale).
2. **Document token lifecycle** (refresh, expiry handling).
3. **Define invite UX** for already-member/expired/invalid cases.
4. **Document API contract** for invite validation + accept.
5. **Add rate limits** for invite creation.

## Architecture Gap Analysis (Feature Exists)
- **Current architecture:**
  - OAuth and provisioning are implemented; onboarding and invite flows exist.
  - Workspace switcher uses mixed persistence (cookie + localStorage).
  - Profile edit backend exists, frontend incomplete.
- **Desired architecture:**
  - Single source of truth for active workspace persistence.
  - Fully defined error handling for invitation and auth flows.
  - Profile edit UI wired to `PATCH /users/me` with validation.
- **Delta:**
  - Align persistence strategy (choose cookie or localStorage, not both).
  - Add error state UI for invite edge cases.
  - Finish profile settings UI + validation.
