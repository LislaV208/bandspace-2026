# Dev Tasks — E01 Auth & Onboarding

## Prerequisites
- user-stories.md
- ux-design.md
- ui-design.md
- high-level-design.md
- low-level-design.md
- acceptance-criteria.md
- test-plan-automated.md
- test-plan-manual.md

## Tasks
- [x] **T01 — Decide & implement active band persistence strategy** (refs: AC‑13, LLD: band-session.store, UX: workspace switch)
  - Choose cookie vs localStorage; remove the other; add migration/cleanup.
- [x] **T02 — Post‑login routing with returnTo** (refs: AC‑01, AC‑02, LLD: login page)
  - Honor `returnTo` and fall back to membership routing rules.
- [ ] **T03 — Invitation page state machine + error UI** (refs: AC‑06, AC‑07, AC‑08, UX/UI: invite states, LLD: useInvitation)
  - Map invalid/expired/already_member/unauthorized/network to explicit UI.
- [ ] **T04 — Invitation accept handling & redirects** (refs: AC‑03, AC‑09, LLD: invite page)
  - Accept invite, set active band, redirect; 401 → login with returnTo.
- [ ] **T05 — Welcome flow + create band validation** (refs: AC‑04, AC‑10, UX/UI: welcome/create band)
  - Inline validation, error handling for 400/401, redirect on success.
- [ ] **T06 — Profile display name UI + optimistic update** (refs: AC‑05, AC‑11, AC‑12, LLD: DisplayNameModal, user-profile.store)
  - Add modal, PATCH `/users/me`, rollback on error.
- [ ] **T07 — Settings page integration** (refs: AC‑05, UX/UI: profile screen)
  - Render profile settings and display name modal.
- [ ] **T08 — Backend contract verification** (refs: AC‑14, AC‑15, LLD: invitations/users)
  - Ensure invite accept returns status; 403 for non-admin invite creation; 400 validations on users/bands.
- [ ] **T09 — Unit/Integration tests** (refs: test-plan-automated.md)
  - `resolveActiveBandId`, `useInvitation` mapping, profile store rollback, API integration tests.
- [ ] **T10 — E2E tests for auth/onboarding** (refs: test-plan-automated.md)
  - login returnTo, invite flows, onboarding create band, profile update.

## Definition of Ready
- All prereqs complete
- Open questions resolved (persistence strategy, token lifecycle, invite UX)
- Test data and environments defined (OAuth + invite fixtures)

## Notes / Risks
- Persistence strategy choice impacts SSR support and future auth flows.
- OAuth test automation may require dedicated test accounts and bypass strategies.
- Invite UX copy/CTA decisions needed for already‑member + expired states.
