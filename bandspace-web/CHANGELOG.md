# Changelog - BandSpace Web

Wszystkie istotne zmiany w projekcie będą dokumentowane w tym pliku.

## [2026-01-06] - Moduł Muzyka (Edycja i Usuwanie Utworów)

### Dodano
- **Song Management:**
    - Dodano możliwość edycji istniejących utworów (zmiana tytułu, statusu, BPM, tonacji).
    - Dodano funkcję usuwania utworów z dialogiem potwierdzenia.
- **Generic UI Components:**
    - `EditButton`, `DeleteButton`: Generyczne komponenty przycisków akcji z ujednoliconym stylem.
    - `DeleteItemDialog`: Generyczny dialog potwierdzenia usunięcia z obsługą stanu `isLoading` i komunikatów.
    - `SongDialog`: Uniwersalny komponent dialogowy obsługujący zarówno tworzenie ("Nowy utwór"), jak i edycję ("Edytuj utwór") z pre-populacją danych.

### Zmieniono
- **Refaktoryzacja:**
    - Zastąpiono `CreateSongDialog` nowym komponentem `SongDialog` w widoku głównym Muzyki.
    - Zaktualizowano `SongHeaderTitle` o obsługę przekazywanego z zewnątrz `editAction` oraz integrację z nowym `DeleteButton`.
    - Zaktualizowano `useSongWorkspace` o funkcję `updateSongAction` oraz usunięcie natywnych alertów `window.confirm` na rzecz dialogów UI.

## [2026-01-05] - Moduł Muzyka (Workspace & Wersjonowanie)

### Dodano
- **Song Workspace:**
    - Nowy widok szczegółowy utworu (`/music/[id]`) z dynamicznym ładowaniem danych.
    - Komponent `SongVersions`: Samodzielny moduł zarządzający historią plików audio z własnym hookiem `useSongVersions`.
    - Komponent `SongComments`: Placeholder dla przyszłego systemu komunikacji zespołu.
    - System Uploadu: Integracja z Cloudflare R2 (Presigned PUT URLs) – pliki audio trafiają bezpośrednio do chmury z obsługą paska postępu.
- **State Management:**
    - `SongsContext`: Globalny cache listy utworów w obrębie modułu, umożliwiający błyskawiczną nawigację ("Zero Flicker") z listy do szczegółów.
    - `MusicPlayerContext`: System zarządzania odtwarzaniem audio dostępny w całym module Muzyka.
- **Global Music Player:**
    - Komponent `MusicPlayer` ("Sticky Player") zintegrowany z layoutem modułu.
    - Obsługa Play/Pause z poziomu listy utworów oraz historii wersji.

### Zmieniono
- **UI Architecture:**
    - Refaktoryzacja `AppPage`: Dodano obsługę dynamicznych nagłówków (`title` jako Node), przycisków powrotu (`backHref`) oraz metadanych (`meta`).
    - Standaryzacja: Pełna migracja modułu Muzyka na komponenty systemowe (`AppActionButton`, `AppBadge`).
    - Layout: Poprawiono wyrównanie nagłówków i strzałek powrotu dla spójności z prototypem.

### Naprawiono
- **Performance:** Wyeliminowano mignięcia "Ładowanie..." podczas przechodzenia z listy do utworu dzięki wstępnemu zasilaniu danymi z `SongsContext`.
- **UX:** Kliknięcie w dowolne miejsce wiersza na liście utworów przenosi teraz do szczegółów (Stretched Link pattern).
- **Linter:** Naprawiono liczne błędy typu `any`, nieużywane zmienne oraz błędy architektoniczne w renderowaniu komponentów.

## [2026-01-05] - Moduł Muzyka (Biblioteka Utworów)

### Dodano
- **Music Feature:**
    - Nowy moduł `src/features/music/` z pełną logiką biblioteki utworów.
    - Komponent `SongList` w formie tabeli (Play | Tytuł | Status | Ostatnia zmiana | Info).
    - Komponent `CreateSongDialog` – samowystarczalny modal do tworzenia utworów z obsługą metadanych (BPM, Tonacja).
    - Hook `useSongs` integrujący stan lokalny z API.
- **UI & Components:**
    - Dodano warianty `success`, `warning`, `neutral` do `AppBadge` dla obsługi statusów muzycznych.
    - Dodano wymuszenie kursora `pointer` dla wszystkich przycisków (`AppActionButton`, `AppFormButton`, `Button`).
- **Nawigacja:** Aktywowano sekcję "Muzyka" w Sidebarze.

### Zmieniono
- **Layout:** Przeniesiono filtry statusów oraz przycisk dodawania do sekcji akcji nagłówka (`AppPage`), optymalizując przestrzeń.
- **UX:** Ujednolicono nazewnictwo ("utwór") oraz poprawiono polską kapitalizację w całym module.
- **Standardy:** Dodano wytyczną "Self-contained Dialogs" do `GEMINI.md`.

### Naprawiono
- **Status Badge:** Naprawiono błąd `TypeError` przy nieznanych statusach poprzez dodanie mechanizmu fallback.
- **Build Error:** Skorygowano błędy składniowe JSX w tabeli utworów.

## [2026-01-05] - Flow Akceptacji Zaproszeń & Theme Alignment

### Dodano
- **Invitations Feature (Consumer Side):**
    - Nowa publiczna trasa `/invite/[token]` dla odbiorców zaproszeń.
    - Dedykowany kontener `Invitations` z logiką logowania i dołączania.
    - Inteligentne wykrywanie istniejącego członkostwa ("Jesteś już członkiem" zamiast "Zaakceptuj").
    - Wyświetlanie profilu aktualnie zalogowanego użytkownika (avatar, e-mail) w stylu spójnym z Sidebarami.
- **Design System & Motyw:**
    - Pełna migracja `AppCard` na klasy semantyczne (`bg-card`).
    - Wymuszenie trybu ciemnego (`dark`) w `RootLayout` dla zachowania spójności.
    - Zsynchronizowano kolory tła w całej aplikacji (użycie `bg-background` zamiast zahardkodowanych wartości HEX).

### Zmieniono
- **UX & Transitions:**
    - Zunifikowano stany ładowania – użycie głównego loadera strony podczas procesów autentykacji i akceptacji zaproszenia (płynne fade-out/fade-in).
    - Refaktoryzacja komponentu `Logo` z użyciem `cva` dla lepszego zarządzania wariantami wielkości.
- **Uprawnienia:** Przycisk zapraszania osób w `BandManagement` jest teraz widoczny wyłącznie dla użytkowników z rolą `ADMIN`.
- **Obsługa Błędów:** Poprawiono wyświetlanie komunikatów o błędach w procesie zaproszeń (teraz wyświetlane są dokładne powody z backendu).

### Naprawiono
- **Layout Shift:** Wyeliminowano skoki interfejsu podczas ładowania danych zaproszenia poprzez stabilizację minimalnej wysokości kontenera.
- **Theme Inconsistency:** Naprawiono błąd białego tła na publicznych stronach poprzez globalne przypisanie klasy `dark` w głównym layoucie.

## [2026-01-04] - Band Management & UI Standardization

### Dodano
- **Invitations Feature:**
    - Modal zaproszeń (`InviteMemberModal`) z "Invisible Mock" pattern dla płynnego UX.
    - Automatyczne generowanie linku po otwarciu okna (bez zbędnych kliknięć).
    - Obsługa kopiowania do schowka z wizualnym feedbackiem.
    - Licznik użyć linku oraz dynamiczne odliczanie dni ważności.
- **UI Architecture (Scaffold):**
    - `AppPage`: Standaryzowany layout dla wszystkich podstron (Nagłówek + Akcje + Treść).
    - `AppLoadingContent`: Inteligentny wrapper obsługujący ładowanie, błędy i płynne przejścia (fade-in) bez skoków layoutu.
    - `AppDialog`: Generyczny wrapper na shadcn Dialog zapewniający spójność.
- **Design System Update:**
    - Wprowadzenie semantycznej palety kolorów `brand` (Blue de France `#1F75FE`) zamiast hardcodowania `cyan`.
    - `AppFormButton` vs `AppActionButton`: Rozdzielenie przycisków na warianty formularzowe (duże) i akcji (kompaktowe).
- **Features:**
    - Nowy widok `BandManagement` (Lista członków zespołu).
    - Karta członka (`MemberCard`) z odświeżonym designem.

### Zmieniono
- **Refaktoryzacja:** Pełna migracja wszystkich komponentów na nową paletę kolorów (`globals.css`).
- **Clean Code:** Usunięcie logiki biznesowej z widoków na rzecz dedykowanych hooków (`useInviteMember`).
- **Fix:** Naprawiono błąd `Hydration Mismatch` w `WorkspaceSwitcher` poprzez opóźnione renderowanie komponentów zależnych od ID.

## [2026-01-03] - Workspace Architecture & Server-Side Auth

### Dodano
- **Session Cookie Authentication:**
    - Przejście z modelu Client-Side Auth na Session Cookies (bardziej bezpieczne, brak mignięć).
    - Implementacja API Routes (`/api/auth/login`, `/api/auth/logout`) do zarządzania ciasteczkami `httpOnly`.
    - Konfiguracja `firebase-admin` po stronie serwera z bezpieczną obsługą kluczy przez Base64.
- **Proxy (Middleware):** Implementacja pliku `proxy.ts` (zgodnie z Next.js 16.1) do globalnej ochrony tras przed nieautoryzowanym dostępem.
- **Server-Side Hydration:**
    - `RootLayout` pobiera profil użytkownika i preferencje zespołu na serwerze (RSC).
    - Inicjalizacja `AuthContext` i `BandContext` danymi serwerowymi zapobiega layout shiftom i spinnerom przy starcie.
- **Workspace Feature:**
    - Implementacja `BandContext` zarządzającego aktywnym zespołem.
    - Obsługa ciasteczka `lastBandId` do zapamiętywania wybranego workspace'u na poziomie serwera.
    - Nowy feature `src/features/workspace` z komponentem `WorkspaceSwitcher`.
- **Onboarding Flow:** Ekran `/welcome` z formularzem tworzenia pierwszego zespołu dla nowych użytkowników.
- **UI & Components:**
    - Integracja **shadcn/ui** (Radix UI) z Tailwind CSS 4.
    - Stworzenie wysokopoziomowych wrapperów: `AppButton`, `FormInput`, `Logo`.
    - Implementacja reużywalnego komponentu `Logo`.
- **Design Alignment:** Dostosowanie wyglądu Sidebaru do prototypu (ikony 20px, proste linie wskaźników, pełne zaokrąglenia aktywnych elementów).

### Zmieniono
- **Refaktoryzacja Architektury:** Wprowadzenie zasady "Wrappers over Primitives" dla komponentów UI (separacja shadcn od logiki biznesowej).
- **Sidebar:** Przebudowa nagłówka Sidebaru – dodanie selektora zespołu pod logotypem marki.
- **Auth Flow:** Synchronizacja stanu SDK klienta z ciasteczkiem sesyjnym przy inicjalizacji aplikacji.

### Naprawiono
- **Hydration Mismatch:** Dodano `suppressHydrationWarning` dla tagu html obsługującego dynamiczne motywy.
- **Infinite Redirect Loop:** Naprawiono błąd zapętlenia przekierowań przy braku ciasteczka sesyjnego przy jednoczesnym zalogowaniu w SDK.
- **Autofill Styles:** Rozwiązano problem z białym tłem pol tekstowych przy autouzupełnianiu w Chrome (trik z transition delay).
- **TypeScript Errors:** Naprawiono liczne błędy typowania przy rozszerzaniu komponentów shadcn i obsłudze modułów zewnętrznych (`js-cookie`).

## [2026-01-03] - Inicjalizacja i Autentykacja (Early Session)

### Dodano
- **Setup Projektu:** Inicjalizacja Next.js z Tailwind CSS 4 i Lucide React.
- **Architektura:** Wprowadzenie Feature-Based Architecture oraz warstwy Service/API Client.
- **Firebase Auth:** Implementacja logowania przez Google (Client SDK).
- **Auth Shell:** Grupy tras `(auth)` i `(protected)`.
