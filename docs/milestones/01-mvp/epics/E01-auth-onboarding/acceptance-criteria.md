# Acceptance Criteria — E01 Auth & Onboarding

## Happy Path
- Given an unauthenticated user opens `/invite/:token`, when the token is valid, then they are redirected to `/login?returnTo=/invite/:token`.
- Given a user logs in with a `returnTo` param, when authentication completes, then they are redirected to that path.
- Given an authenticated user with a valid invite and no existing membership, when they accept the invite, then they are added to the band, the active band is set, and they land on the band dashboard.
- Given a new authenticated user without memberships, when they create a band on the welcome flow, then the band is created, set as active, and the user is redirected to the band dashboard.
- Given a user opens Settings, when they submit a valid display name, then the profile is updated and reflected immediately in the UI.

## Edge Cases
- Given an invite token is invalid, when the invite page loads, then the UI shows an “invalid invite” state with a clear next action.
- Given an invite token is expired, when the invite page loads, then the UI shows an “expired invite” state with a clear next action.
- Given a user already belongs to the band, when they attempt to accept the invite, then the UI shows an “already a member” state with a “Go to band” action.
- Given any invite or onboarding request returns `401`, when the response is received, then the user is redirected to login with a `returnTo` pointing back to the original page.
- Given band creation fails validation, when the API returns `400`, then field-level errors are shown inline and submission is blocked until fixed.
- Given display name validation fails, when the user submits, then field-level errors are shown and the update is not persisted.
- Given an optimistic profile update fails, when the API responds with an error, then the UI rolls back to the previous display name.
- Given a persisted active band ID is stale, when memberships are resolved, then the app selects a valid membership and updates persistence.

## Role‑based
- Given a non-admin user, when they attempt to create an invitation, then the API returns `403` and the UI shows an authorization error.
- Given an admin user, when they create an invitation, then a token and expiry details are returned and shown.
