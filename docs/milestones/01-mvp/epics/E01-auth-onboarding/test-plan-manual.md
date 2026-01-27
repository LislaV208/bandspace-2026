# Manual Test Plan — E01 Auth & Onboarding

## Data Setup
- Test users:
  - **User A**: no memberships.
  - **User B**: member of Band A and Band B.
  - **User C**: admin of Band A.
- Invitations:
  - **Valid invite** for Band A (not yet accepted).
  - **Expired invite** for Band A.
  - **Invalid invite** token (non-existent).
  - **Already-member invite** (User B already in Band A).
- Environment: ensure OAuth test accounts available; ability to force 401 responses for invite/onboarding endpoints (or use token expiry).

## Happy Path
1. Open app unauthenticated → click “Continue with Google”. → **Expected:** OAuth completes, user is logged in.
2. Log in as **User A** (no memberships). → **Expected:** redirected to `/welcome` with Create + Join CTAs.
3. On `/welcome`, choose **Create Your First Band**, enter valid name, submit. → **Expected:** band created, active band set, redirected to dashboard.
4. Log in as **User C** (admin) → open Members/Invites → generate invite. → **Expected:** token + expiry displayed; link copy works.
5. Open **valid invite** link while logged out. → **Expected:** redirected to `/login?returnTo=/invite/:token`.
6. Complete login. → **Expected:** return to invite page; band name shown; “Join Band” CTA visible.
7. Click **Join Band**. → **Expected:** membership created; active band set to Band A; redirected to band dashboard.
8. Open Settings/Profile, edit display name, save. → **Expected:** display name updates immediately in UI and persists after refresh.

## Edge Cases
1. Open **invalid invite** link. → **Expected:** “Invalid invite” state with clear CTA (request new invite / back to login).
2. Open **expired invite** link. → **Expected:** “Expired invite” state with CTA.
3. Open **already-member invite** (User B). → **Expected:** “Already a member” state with “Go to band” action.
4. Force 401 on invite/onboarding API (e.g., stale token). → **Expected:** redirect to login with `returnTo` pointing to original page.
5. Create band with empty name. → **Expected:** inline validation error; no submission.
6. Update display name to empty/invalid. → **Expected:** inline validation error; no persistence.
7. Simulate server error on profile update. → **Expected:** UI rolls back to previous display name and shows error banner.
8. Persisted active band id stale (remove membership in backend). → **Expected:** app selects valid membership and updates persistence.
9. Non-admin attempts to generate invite. → **Expected:** UI hides action; if forced, API returns 403 with auth error.

## Regression Checklist
- [ ] OAuth login still works for returning users.
- [ ] Workspace switcher lists memberships and switches active band.
- [ ] No UI regressions on auth, welcome, invite, settings screens.
