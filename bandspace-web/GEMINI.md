# Gemini Context File (Frontend Web)

## Project: BandSpace Web

**Type:** Web Application (Frontend)
**Status:** Phase 1: CORE (Setup - Jan 2026).
**Tech Stack:** 
- **Framework:** Next.js (App Router)
- **Library:** React 19
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript
- **Authentication:** Firebase Auth (Client-side SDK) + Session Cookies (Server-side)

## UI Component Guidelines
We follow a hybrid approach to UI components to balance speed, maintenance, and visual control:

### Category A: 100% Custom (Hand-crafted)
Use standard HTML tags and Tailwind CSS for visual-heavy, mostly static elements. Avoid shadcn overhead here.
- **Cards / Containers:** Standard `div` with border, padding, and background (use `AppCard` wrapper).
- **Typography:** `h1`-`h6`, `p`, `span`.
- **Badge / Tag:** Simple `span` with background/border (use `AppBadge` wrapper).
- **Avatar:** Image in a circle (use `AppAvatar` wrapper).
- **Input / Textarea:** Simple `<input>`/`<textarea>` with focus/disabled states.
- **Buttons (Specialized):**
    - `AppFormButton`: For forms, `w-full`, `h-12`, default `type="submit"`.
    - `AppActionButton`: For UI actions (headers, toolbars), compact size, default `type="button"`.

### Category B: Headless Primitives (shadcn/ui / Radix UI)
Use these for components with complex logic, accessibility requirements, or states (open/closed, focus-trapping).
- **Dropdown Menu**
- **Dialog / Modal**
- **Select**
- **Tooltip**
- **Tabs / Accordion**
- **Sheet / Drawer**

## Architecture & Conventions
- **Standardized Layouts (Scaffold Pattern):**
    - **`AppPage`**: Use as the entry point for all views. It standardizes the layout, title, subtitle, icon, and actions. It also integrates `AppLoadingContent` for consistent loading/error states.
    - **`AppLoadingContent`**: Standardized cross-fade transition between loader and content/error.
- **App Router:** Utilize Next.js App Router for layouts and routing.
- **Server vs Client Components:** Use Server Components by default. Use `'use client'` only when necessary.
- **Composition Pattern:** Create "Wrapper" or "Feature" components in `src/features/<feature>/components/` or `src/components/` that compose primitives.

## Architecture & Patterns (MVVM-like)
To maintain separation of concerns and testability, we follow a pattern similar to Flutter's BLoC or MVVM:
1.  **Services (`src/services/`):** Pure TypeScript classes/functions. Only layer allowed to talk to external SDKs (Firebase, Axios, Fetch). No React dependency.
2.  **Logic/State (`src/features/<domain>/hooks/` or `src/context/`):** React Hooks that manage state and orchestrate services. This is where business logic resides.
3.  **UI Components (`src/features/<domain>/components/`):** "Dumb" components focused on rendering. They receive data and callbacks from hooks/context.

## Data Fetching & UX Strategy
- **Streaming & Suspense:** Prioritize **Streaming Server Rendering**.
    - Never block the main page navigation with heavy data fetching.
    - Wrap data-dependent components in `<Suspense fallback={<Skeleton />}>`.
    - This ensures the "App Shell" (Layout, Navigation) renders immediately, while content loads asynchronously.
- **Loading UI:** Use `loading.tsx` for route-level loading states and granular `<Suspense>` boundaries for component-level loading.
- **Hybrid Approach:** 
    - Use **Server Components** for initial data fetching (SEO, Performance).
    - Use **Client Components** only when real-time updates (e.g., sockets) or heavy client-side interactivity is required.

## Development Rules
1.  **Clean Code:** Maintain high readability and self-documenting code.
2.  **Strong Typing:** No `any`. Define interfaces/types for all data structures and component props.
3.  **Theming & Design System:** NEVER hardcode colors (e.g., `cyan-500`, `blue-600`). Use semantic theme variables defined in `globals.css` (e.g., `brand-500`, `primary`, `accent`). This applies to colors, spacing, and border-radius to ensure maintainability and easy theme switching.
4.  **Main Component Naming:** The main entry point component of a feature must be named exactly like the feature/domain (e.g., `src/features/band-management/BandManagement.tsx` instead of `BandManagementView.tsx`).
5.  **Folder Structure (Feature-Based):** 
    - **`src/app/`**: **ROUTING ONLY.** Pages should be thin wrappers importing feature containers.
    - **`src/features/`**: Business logic and domain components.
        - `src/features/<domain>/<DomainName>.tsx`: Entry point / Container.
        - `src/features/<domain>/components/`: Internal sub-components (e.g., `LoginInput.tsx`).
        - `src/features/<domain>/hooks/`: Logic & State.
        - `src/features/<domain>/api/`: Services/API calls.
    - **`src/components/`**: **SHARED UI** atoms/molecules (Buttons, Inputs, Modal) agnostic to business logic.
    - **`src/lib/`**: Global configuration, utility functions, and providers.
6.  **Testing:** Plan for Playwright (E2E) and Vitest (Unit) as the project grows.
7.  **Self-contained Dialogs:** Dialog components (modals) should manage their own internal state (open/close). They should receive a `trigger` prop (the element that opens them) and handle the form logic/submission internally. This improves reusability and keeps parent components clean.
8.  **Documentation:** Keep this file updated with frontend-specific architectural decisions.

## 🔗 References
- **Global Context:** `../GEMINI.md`
- **Core Specs:** `@docs/1_core/3_frontend.md`
- **Backend API:** `@docs/1_core/2_backend.md`