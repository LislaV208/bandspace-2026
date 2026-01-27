# Low‑Level Design — E01 Auth & Onboarding

## File/Module Changes
### Frontend (Next.js App Router)
- **Modify** `src/app/(auth)/login/page.tsx`
  - Ensure post‑login routing uses memberships + last active band resolution.
  - Support `returnTo` (query param) so unauthenticated invite flow returns to `/invite/:token`.
- **Modify** `src/app/invite/[token]/page.tsx`
  - Add token validation state machine: `loading → valid | invalid | expired`.
  - If unauthenticated: redirect to `/login?returnTo=/invite/:token`.
  - If authenticated: show invite details + accept CTA.
- **Modify** `src/features/invitations/hooks/useInvitation.ts`
  - Surface explicit error types (`invalid`, `expired`, `already_member`, `unauthorized`, `network`).
- **Modify** `src/features/invitations/Invitations.tsx`
  - Render explicit error banners per state (expired, invalid, already member, unauth).
- **Modify** `src/app/(onboarding)/welcome/page.tsx` + `src/features/onboarding/components/CreateBandForm.tsx`
  - Wire to `POST /bands` and handle validation errors.
  - On success: update active band in session store and redirect to band dashboard.
- **Modify** `src/features/bands/band-session.store.ts`
  - Choose **single** persistence strategy for active band (cookie **or** localStorage) and remove the other.
  - Provide helper for `resolveActiveBandId(memberships, persistedId)`.
- **Modify** `src/features/bands/BandSwitcher.tsx`
  - Use unified persistence and guard against stale IDs.
- **Add** `src/features/user-profile/components/DisplayNameModal.tsx`
  - UI for editing display name (with max length + required validation).
- **Modify** `src/features/user-profile/api/user-profile.api.ts`
  - Add `updateProfile` call to `PATCH /users/me`.
- **Modify** `src/features/user-profile/stores/user-profile.store.ts`
  - Add optimistic update + rollback on error.
- **Add** `src/app/(protected)/settings/page.tsx` (or existing settings route)
  - Render profile settings + display name modal.

### Backend (NestJS)
- **No new modules** expected; leverage existing controllers/services:
  - `src/bands/invitations.controller.ts`
  - `src/bands/invitations.service.ts`
  - `src/bands/bands.controller.ts`
  - `src/users/users.controller.ts`
- **Modify** invitation service responses (if needed) to include explicit status in accept response:
  - `success | already_member` (already supported) and surface consistently.
- **Ensure** `GET /invitations/:token` returns 404 for invalid/expired tokens (already done); frontend must map to user‑facing states.

## Data Model
- **New fields:** None for MVP.
- **Migrations:** None.
- **Notes:** Invitation expiry already stored in `BandInvitation.expiresAt`; enforcement remains in service.

## API
### Auth / Session
- **Auth token**: Firebase ID token sent in `Authorization: Bearer <token>`.

### Users
- **Endpoint:** `GET /users/me`
  - **Response:** user with `memberships[]` (band + role).
- **Endpoint:** `PATCH /users/me`
  - **Request:** `{ displayName: string }`
  - **Response:** updated user with memberships.
  - **Errors:** `400` (validation), `401` (missing/invalid token).

### Bands
- **Endpoint:** `POST /bands`
  - **Request:** `{ name: string }`
  - **Response:** band object.
  - **Errors:** `400` (validation), `401` (unauth).
- **Endpoint:** `GET /bands`
  - **Response:** bands for current user.

### Invitations
- **Endpoint:** `POST /bands/:id/invitations`
  - **Response:** `{ token, bandId, expiresAt, daysRemaining }`
  - **Errors:** `403` (non‑admin), `401` (unauth).
- **Endpoint:** `GET /invitations/:token`
  - **Response:** `{ token, bandId, bandName, expiresAt }`
  - **Errors:** `404` (invalid/expired).
- **Endpoint:** `POST /invitations/:token/accept`
  - **Response:** `{ status: "success" | "already_member", bandId }`
  - **Errors:** `401` (unauth), `404` (invalid/expired).

## State
- **Auth session store**: keep Firebase user + ID token refresh status; ensure re‑auth on 401.
- **User profile store** (`user-profile.store.ts`): cache `users/me` response; update on PATCH.
- **Band session store** (`band-session.store.ts`): single source of truth for active band persistence.
- **Invitation hook**: local state for validation/accept status to drive UI.

## Error Handling
- **Invite invalid/expired** → show dedicated page state with CTA back to login/onboarding.
- **Invite already member** → show message + “Go to band” CTA.
- **Unauthorized** (401) → redirect to login with `returnTo`.
- **Forbidden** (403 on invite creation) → inline error on invite UI.
- **Validation** (400) on band name or display name → inline field errors.
- **Network/timeout** → retry CTA + non‑blocking toast.

## Performance
- Avoid double‑fetch after login: hydrate user profile once, reuse for routing.
- Cache memberships in client store; only refresh on band creation/invite accept.
- Debounce display name updates (save on submit).

## Current vs Desired Implementation
- **Current files/behavior:**
  - Invite flow and onboarding exist but UI error states and return‑to login path are inconsistent.
  - Active band persistence uses localStorage only in `band-session.store.ts` (HLD noted mixed persistence).
  - Profile edit backend exists; frontend UI is incomplete.
- **Desired files/behavior:**
  - Invite page handles invalid/expired/already_member with clear UX and return‑to login.
  - Active band persistence uses a single strategy (cookie or localStorage).
  - Profile edit modal wired to `PATCH /users/me` with validation.
- **Concrete changes needed:**
  - Implement explicit invite state machine and error banners.
  - Decide persistence strategy and remove the other path.
  - Add profile edit component and update store for optimistic updates.

## Audit & Gaps
1. **Persistence strategy** decided → **localStorage** as single source of truth (MVP; no multi-band switching).
2. **Invite UX** for already‑member + expired states → needs final copy/CTA confirmation.
3. **Token lifecycle** decided → **silent refresh** on 401; document client behavior.
