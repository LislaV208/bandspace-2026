# Core Module: Frontend Spec (Next.js)

## Status Implementacji
- [x] Konfiguracja Next.js 16 + Tailwind 4.
- [x] Integracja Firebase Auth (Hybrid: Client SDK + Session Cookies).
- [x] App Shell (Sidebar, Protected Layout).
- [x] Workspace Management (BandContext + Switcher).
- [x] Onboarding Flow (/welcome).
- [x] Server-Side Hydration (Zero-Flash UI).

## Architektura (MVVM-like Feature-Based)

### 1. Struktura Katalogów
Zastosowano strukturę **Feature-Based**, aby odizolować logikę biznesową od routingu i generycznych komponentów UI.
- `src/app`: Definicje tras (Proxy, Layouts, Pages).
- `src/features/<domain>`: Serce aplikacji. Zawiera kontenery, komponenty wewnętrzne, hooki i API.
- `src/components`: 
    - `ui/`: Niskopoziomowe prymitywy (shadcn/ui).
    - `wrappers/` (w root `src/components`): Wysokopoziomowe komponenty (np. `AppButton`, `FormInput`) budowane na bazie prymitywów.
- `src/services`: Czyste moduły TS (Client-side i Server-side).

### 2. Warstwy Logiki
- **Services:** Komunikacja z API (`api-client.ts`).
- **Context/Hooks:** Zarządzanie stanem (np. `AuthContext` dla sesji, `BandContext` dla aktywnego workspace'u).
- **Server Components:** `RootLayout` i `ProtectedLayout` wykonują wstępne pobieranie danych i przekierowania po stronie serwera.

## UX & Auth Flow
1.  **Session Cookies:** Główny mechanizm autentykacji. Ciasteczka `httpOnly` chronią przed XSS i umożliwiają pracę w `Proxy` (Middleware) oraz Server Components.
2.  **Server-Side Hydration:** Stan kontekstów (`Auth`, `Band`) jest inicjowany na serwerze i przekazywany do klienta. Eliminuje to "miganie" pustą treścią i stany ładowania przy odświeżaniu strony.
3.  **Workspace Model:** Aplikacja zawsze pracuje w kontekście konkretnego zespołu. Wybór jest zapamiętywany w ciasteczku `lastBandId`, co pozwala serwerowi na natychmiastowe wyrenderowanie właściwego workspace'u.
4.  **Zero-Friction Onboarding:** Nowi użytkownicy bez zespołów są automatycznie kierowani do `/welcome`.

## Główne Komponenty
- **Sidebar:** Zawiera logotyp marki oraz `WorkspaceSwitcher` do szybkiego przełączania kontekstów.
- **WorkspaceSwitcher:** Reużywalny komponent (shadcn DropdownMenu) zarządzający listą zespołów użytkownika.
- **Logo:** Centralny komponent tożsamości wizualnej z obsługą wielu rozmiarów.
