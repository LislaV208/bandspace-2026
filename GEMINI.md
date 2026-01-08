# Gemini Context File (Root)

## Project: BandSpace

**Typ:** Monorepo-style Workspace
**Status:** Faza 1: CORE (Styczeń 2026)
**Wizja:** "System Operacyjny dla Zespołu" - platforma SaaS (Web & Mobile) do zarządzania zespołem muzycznym.

## 📂 Struktura Projektu

### 1. Dokumentacja (`docs/`)
**WAŻNE:** Przed rozpoczęciem jakichkolwiek prac implementacyjnych, zapoznaj się z odpowiednią dokumentacją.
*   `docs/wizja_produktu.md`: Główna wizja, cele biznesowe i roadmapa.
*   `docs/backend_structure_v1.md`: Architektura backendu, stack technologiczny, schema bazy danych.
*   `docs/1_core/`: Szczegółowa specyfikacja dla obecnej Fazy 1 (Auth, Users, Bands).

### 2. Backend (`bandspace-backend/`)
*   **Technologia:** NestJS, TypeScript, Prisma, PostgreSQL.
*   **Instrukcje szczegółowe:** Patrz `bandspace-backend/GEMINI.md`.
*   **Zadania:** API, Autentykacja (Firebase), Baza Danych.

### 3. Frontend Web (`bandspace-web/`)
*   **Technologia:** Next.js (App Router), TypeScript.
*   **Zadania:** Aplikacja kliencka przeglądarkowa.

### 4. Mobile (`bandspace-mobile/`)
*   **Technologia:** Flutter (Dart).
*   **Zadania:** Aplikacja mobilna (iOS/Android).

### 5. Prototyp (`bandspace-prototype/`)
*   **Technologia:** React (Vite), TypeScript.
*   **Zadania:** Szybka walidacja UI/UX, makiety funkcjonalne.

## 🚀 Zasady Pracy

0.  **Zainicjalizuj System:**
    *   Przy każdym rozpoczęciu jakiegokolwiek zadania, na samym początku zapoznaj się ze wszystkimi dokumentami w `@docs/**` oraz z plikiem `GEMINI.md` z każdego projektu (jeżeli istnieje). Traktuj to jako komendę "zainicjalizuj system".

1.  **Requirements-Driven Development (KLUCZOWE):**
    *   Każde zadanie programistyczne rozpoczynaj od analizy pliku `requirements.md` w odpowiednim module (np. `@docs/1_core/requirements.md`).
    *   Wszelkie prace muszą odnosić się do konkretnego User Story lub AC (Acceptance Criteria).
    *   **Żywa Dokumentacja:** Jeśli podczas prac zmieniają się założenia lub dochodzą nowe funkcje, **NAJPIERW zaktualizuj plik wymagań**, a dopiero potem implementuj zmiany w kodzie.
    *   **Code-First Analysis:** Nowe wymagania muszą być tworzone w oparciu o analizę istniejącego kodu i architektury, aby zapewnić spójność z obecnym stanem systemu.
    *   **Mobile:** Na obecnym etapie (Faza 1) nie definiujemy Kryteriów Akceptacji dla klienta mobilnego, dopóki nie rozpoczniemy prac nad tym projektem.
2.  **Kontekst:** Zawsze sprawdzaj, w którym katalogu pracujesz. Nie mieszaj zależności między projektami.
3.  **Język:**
    *   **Kod/Komunikaty commitów:** Angielski.
    *   **Dyskusja/Dokumentacja:** Polski.
4.  **Dokumentacja Ogólna:** Traktuj folder `docs/` jako "Single Source of Truth" dla całej architektury.
5.  **Bezpieczeństwo:** Nie hardcoduj sekretów/kluczy API. Używaj zmiennych środowiskowych (`.env`).

## 🔗 Przydatne Odniesienia (Symbole)
*   `@docs` -> odnosi się do katalogu `docs/` w root.
*   `@backend` -> odnosi się do `bandspace-backend/`.
*   `@web` -> odnosi się do `bandspace-web/`.
*   `@mobile` -> odnosi się do `bandspace-mobile/`.