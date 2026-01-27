# UI Design — E01 Auth & Onboarding

> Text-only UI spec for key screens in the auth + onboarding epic. Built from `ux-design.md` and existing app behavior.

---

## Screen: Auth Landing (Unauthenticated)

## Screen Structure
- Header: Brand mark + short value line (one sentence).
- Main: Centered auth card.
- Footer: Subtle legal/terms links (optional).

## Components
- **Auth Card** — contains headline, short helper copy, primary Google button.
- **Primary Button** — “Continue with Google” (Google icon left-aligned).
- **Inline Error Banner** — appears inside card for OAuth failure.

## Actions / CTA Priority
1. Primary: Continue with Google
2. Secondary: None (avoid distracting links)

## States
- Loading: Button shows spinner + disabled state, “Signing you in…”
- Empty: N/A
- Error: Inline banner “Sign-in failed. Try again.” + retry button

## Accessibility
- Button has clear focus ring, full-width tap target (min 44px height).
- Error banner announced (ARIA live) for screen readers.

---

## Screen: Welcome (No Bands)

## Screen Structure
- Header: “Welcome to BandSpace” + short explanation.
- Main: Two large CTA cards side-by-side (desktop) / stacked (mobile).
- Footer: “Already have a link? Use the invitation option.” (reinforces path).

## Components
- **CTA Card: Create Band** — icon + title + 1–2 lines description + primary button.
- **CTA Card: Join via Invitation** — icon + title + 1–2 lines description + primary button.
- **Body Text** — clarifies that you can create or join a band.

## Actions / CTA Priority
1. Primary: Create Your First Band
2. Secondary: Join via Invitation Link

## States
- Loading: CTA buttons show spinner if action starts immediately.
- Empty: N/A (this is the empty state)
- Error: Inline banner for failed navigation or API errors

## Accessibility
- Cards are fully keyboard navigable (card focus + button focus).
- Ensure sufficient contrast between card backgrounds and text.

---

## Screen: Create Band (Modal or Dedicated Page)

## Screen Structure
- Header: “Create your band”
- Main: Single field form (Band Name) + submit
- Footer: Subtle cancel/back link

## Components
- **Text Field** — Band Name
- **Primary Button** — Create Band
- **Secondary Link** — Back to welcome
- **Inline Validation** — “Band name is required”

## Actions / CTA Priority
1. Primary: Create Band
2. Secondary: Back/Cancel

## States
- Loading: Create button disabled + spinner
- Empty: N/A
- Error: Inline field validation or generic “Something went wrong”

## Accessibility
- Autofocus on Band Name input
- Error text associated with input (aria-describedby)

---

## Screen: Invitation Landing (via Link)

## Screen Structure
- Header: Band name prominent
- Main: Invitation summary card
- Footer: Secondary navigation (Back to welcome)

## Components
- **Invite Card** — band name, optional avatar, short message
- **Primary Button** — Join Band
- **Error Panel** — for invalid/expired/already member cases

## Actions / CTA Priority
1. Primary: Join Band
2. Secondary: Go to band dashboard (if already member)

## States
- Loading: Join button spinner
- Empty: N/A
- Error:
  - Expired/invalid token page with CTA “Request a new invite”
  - Already a member → “Go to band dashboard”

## Accessibility
- Error page uses clear heading and provides primary action.

---

## Component: Workspace Switcher (Global Nav)

## Screen Structure
- Trigger: Current band name + avatar in top bar
- Menu: List of bands + “Create new band” action at bottom

## Components
- **Workspace List Item** — band name + optional avatar + active indicator
- **Create New Band** — tertiary action

## Actions / CTA Priority
1. Primary: Select band
2. Secondary: Create new band

## States
- Loading: “Switching…” overlay on selected item
- Empty: If only one band, show it with subtle helper text + create action
- Error: Toast “Couldn’t switch workspace. Try again.”

## Accessibility
- Menu is keyboard navigable (arrow keys + Enter)
- Active item has visible state for contrast and focus

---

## Screen: Profile / Settings (Display Name)

## Screen Structure
- Header: “Profile”
- Main: Avatar + display name field + save
- Sidebar: (optional) Settings nav

## Components
- **Avatar** — current Google avatar (readonly in MVP)
- **Text Field** — Display Name
- **Primary Button** — Save

## Actions / CTA Priority
1. Primary: Save
2. Secondary: None (avoid extra actions here)

## States
- Loading: Save button spinner
- Empty: N/A
- Error: Inline validation (required), banner for server error

## Accessibility
- Input labels always visible
- Save button has clear focus outline

---

## Screen: Members / Invites (Admin)

## Screen Structure
- Header: Members list + invite tools
- Main: Table/list of members
- Aside: Invite actions

## Components
- **Members List Item** — avatar, name, role, status
- **Invite Action** — “Generate Invitation Link” + “Copy Link”
- **Empty State** — “You’re the first member.”
- **No Active Invites** — empty invite area with CTA

## Actions / CTA Priority
1. Primary: Generate Invitation Link
2. Secondary: Copy Link (appears after generation)

## States
- Loading: Generate link button spinner
- Empty: No members / no invites
- Error: Non-admin 403 hides controls; fallback banner if API returns 403

## Accessibility
- Copy button has clear label and success feedback (toast)

---

## Confirmed Decisions
- **Welcome CTAs:** “Create Band” is primary; “Join via Invitation” is clearly secondary.
- **Profile Editing (MVP):** Lightweight modal in settings/profile, not a full page.
- **Error Pattern:** Inline banner per screen; toast reserved for global/system errors.
- **Invite UX copy/CTA:**
  - **already_member:** “Już jesteś członkiem.” → CTA: “Przejdź do bandu”
  - **expired:** “Zaproszenie wygasło.” → CTA: “Poproś o nowe zaproszenie”
  - **invalid:** “Nieprawidłowe zaproszenie.” → CTA: “Wróć do logowania”

---

## Audit & Gap Analysis (UI)

### What Likely Exists Today
- OAuth sign-in flow and basic /welcome screen
- Workspace switcher UI (but inconsistent state handling)
- Invitation acceptance page with limited error UX
- Profile edit backend ready (UI incomplete)

### Gaps to Close
1. **/welcome polish** — CTA hierarchy and guidance copy are weak
2. **Invite errors** — missing dedicated error states (expired/invalid/already member)
3. **Workspace switcher** — needs clear active state + loading feedback
4. **Profile edit UI** — missing form polish + validation feedback
5. **Global error patterns** — inconsistent banner/toast usage across auth screens

---

## UI Alignment Checklist
- [ ] Matches desired hierarchy (auth → welcome → create/join)
- [ ] CTA priority correct (Create > Join, Join > secondary nav)
- [ ] Empty/error states implemented (welcome, invites, members)

