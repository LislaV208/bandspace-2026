# UX Design — E01 Auth & Onboarding

## Primary Flow
1. User lands on app (unauthenticated) and selects **“Continue with Google”**.
2. Google OAuth completes; user returns authenticated.
3. System checks memberships:
   - If **no bands** → redirect to **/welcome**.
   - If **has bands** → go to last active band (or picker if none stored).
4. On **/welcome**, user sees two primary CTAs:
   - **Create Your First Band**
   - **Join via Invitation Link**
5. User chooses **Create Your First Band** → enters band name → submit.
6. System creates Band + Admin membership → redirects to band dashboard.
7. User sees dashboard with workspace context set; can access member list, profile, and workspace switcher.

## Alternative Flows
- **Returning user with existing bands**
  - After OAuth, app reads last active band from storage and routes directly to that dashboard.
  - If last active band missing, show workspace picker list.

- **Join via invitation (new or existing user)**
  1. User opens invitation link.
  2. If unauthenticated → redirect to Google OAuth → return to invite page.
  3. Invite landing shows band name + **Join Band** CTA.
  4. User taps **Join Band** → membership created → redirect to band dashboard.

- **Switch workspace**
  - User opens workspace switcher → selects another band → active context updates and app refreshes data.

- **Edit profile**
  - User opens profile/settings → sees current display name + avatar.
  - User edits display name → saves → immediate UI update across workspaces.

- **Invite new members (Admin)**
  - Admin opens members/settings → clicks **Generate Invitation Link** → link displayed with expiry.
  - Admin copies link and shares externally.

## Empty States
- **No bands**: /welcome screen with clear explanation and two primary CTAs.
- **Workspace switcher with 1 band**: show current band only + subtle “Create new band” action.
- **Members list (edge case)**: if only the user exists, show “You’re the first member.”
- **Invitation list/area** (if present): show “No active invites” + CTA to generate.

## Error States
- **OAuth failure or cancelled**: inline banner “Sign-in failed. Try again.” + retry CTA.
- **Invitation token invalid/expired**: error page with “This invitation has expired or is invalid.” + CTA “Request a new invite”.
- **Already a member**: message “You’re already in this band.” + CTA “Go to band dashboard”.
- **Non-admin tries to invite**: hidden button; if API returns 403, show “You don’t have permission to invite members.”
- **Profile validation**: empty display name → inline field error “Display name is required.”
- **Network / server error**: generic “Something went wrong. Please try again.” with retry option.

## Copy / Messaging Notes
- Tone: friendly, fast, and reassuring. Avoid jargon.
- Primary CTA labels:
  - “Continue with Google”
  - “Create Your First Band”
  - “Join via Invitation Link”
  - “Generate Invitation Link” / “Copy Link”
- Invitation messaging should show **band name** prominently.
- Error copy should be concise and action-oriented.

## Flow Audit (Feature Exists)
- **Current flow:**
  - OAuth sign-in works and auto-provisions users.
  - /welcome exists but lacks polished UX.
  - Workspace switcher exists; state handling is inconsistent.
  - Invitation acceptance works; error handling is limited.
  - Profile edit backend is ready; frontend is incomplete.
- **Friction points:**
  - New users can hit a bland /welcome screen with weak guidance.
  - Switching bands may not persist reliably (cookie vs localStorage mismatch).
  - Invite errors (expired/invalid) lack clear UI feedback.
  - Profile editing not exposed clearly in UI.
- **Required changes:**
  - Strengthen /welcome onboarding with clear CTAs and context.
  - Standardize workspace persistence strategy.
  - Add invite error screens and “already member” handling.
  - Complete profile edit form and validation UI.
