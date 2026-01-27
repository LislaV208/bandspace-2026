# Automated Test Plan — E01 Auth & Onboarding

## Test Types
- **Unit**
  - `resolveActiveBandId(memberships, persistedId)` picks valid membership and updates persistence when stale.
  - `useInvitation` maps API errors to explicit states (`invalid`, `expired`, `already_member`, `unauthorized`, `network`).
  - `user-profile.store` optimistic update + rollback on PATCH failure.
  - Display name and band name client-side validation helpers (required / max length).
- **Integration**
  - Backend: `POST /invitations/:token/accept` returns `success` vs `already_member`.
  - Backend: `POST /bands/:id/invitations` returns 403 for non-admin.
  - Backend: `PATCH /users/me` validation errors (400) and unauthorized (401).
  - Frontend: login `returnTo` + routing decisions based on `/users/me` memberships.
- **E2E**
  - OAuth login → `returnTo` redirect to `/invite/:token`.
  - New user → `/welcome` → create band → redirect to dashboard with active band set.
  - Valid invite → accept → membership created → redirect to dashboard.
  - Invalid/expired invite → error state + CTA shown.
  - Already-member invite → “already a member” state + “Go to band” CTA.
  - Profile display name update → UI reflects change; rollback on API error.
  - 401 on invite/onboarding → redirects to login with `returnTo`.

## AC Coverage Map
- **AC‑01** (unauth user opens `/invite/:token` → redirect to login w/ returnTo) → E2E: unauth invite redirect; Integration: login `returnTo` handling.
- **AC‑02** (login with `returnTo` redirects post-auth) → E2E: OAuth + `returnTo` path restored.
- **AC‑03** (accept invite adds membership + active band + dashboard) → E2E: invite accept success; Integration: accept response `success`.
- **AC‑04** (new user create band → active band + dashboard) → E2E: create band flow; Integration: `POST /bands` success.
- **AC‑05** (settings display name update reflects immediately) → Unit: optimistic update; E2E: settings save.
- **AC‑06** (invalid invite shows invalid state) → E2E: invalid token UI.
- **AC‑07** (expired invite shows expired state) → E2E: expired token UI.
- **AC‑08** (already member state w/ go-to action) → E2E: already_member UI.
- **AC‑09** (401 on invite/onboarding → login w/ returnTo) → E2E: forced 401 redirects; Integration: auth guard.
- **AC‑10** (band create 400 → inline errors) → Unit: validation; Integration: 400 validation; E2E: inline errors.
- **AC‑11** (display name validation → inline errors, no persist) → Unit + E2E: validation UI.
- **AC‑12** (optimistic update failure → rollback) → Unit: rollback; E2E: revert on server error.
- **AC‑13** (stale active band id resolved) → Unit: `resolveActiveBandId`.
- **AC‑14** (non-admin invite creation 403) → Integration: API 403; UI error banner.
- **AC‑15** (admin invite creation returns token + expiry) → Integration: API response shape.

## Fixtures / Mocks
- Users: new user (no memberships), user with memberships, admin vs member roles.
- Bands: band A/B with memberships.
- Invitations: valid token, expired token, invalid token, already-member token.
- Auth: Firebase auth mock (ID token) + unauth state.
- API mocks: `/users/me`, `/bands`, `/invitations/:token`, `/invitations/:token/accept`.

## Test Locations
- **Frontend**: `/bandspace-web/src/features/**/__tests__` (unit) and `/bandspace-web/tests/e2e/**`.
- **Backend**: `/bandspace-backend/test/integration/**` and `/bandspace-backend/src/**/__tests__`.

## Existing Tests Audit
- **Current tests:** Unknown (feature partially implemented; no explicit E2E coverage documented).
- **Gaps:** E2E coverage for invite flow + returnTo; unit tests for active band resolution; profile update optimistic rollback.
- **New tests required:** E2E invite/onboarding flows, unit store tests, backend integration for invite accept + permissions.
