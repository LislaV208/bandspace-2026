# Wymagania Funkcjonalne - Moduł 1: CORE

Dokument ten definiuje User Stories (Historie Użytkownika) oraz Kryteria Akceptacji (AC) dla fundamentalnej warstwy systemu BandSpace.

Legenda statusu:
- [x] Zaimplementowane (Backend & Frontend)
- [~] Częściowo zaimplementowane / W trakcie
- [ ] Do zrobienia

---

## Epik 1: Tożsamość i Profil (Auth & User)

### US-CORE-01: Logowanie i Rejestracja (Just-in-Time)
**Jako** Nowy lub powracający Użytkownik
**Chcę** Zalogować się do aplikacji używając konta Google
**Aby** Uzyskać bezpieczny dostęp do moich zespołów i danych

#### Kryteria Akceptacji
**Wspólne / Logika Biznesowa:**
- [x] **Auto-Provisioning:** Przy pierwszym logowaniu, jeśli użytkownik nie istnieje w bazie, system tworzy go automatycznie na podstawie tokenu.
- [x] **Data Sync:** Imię, nazwisko i avatar są pobierane z Google tylko przy tworzeniu konta. Kolejne logowania nie nadpisują lokalnych zmian.

**Backend API:**
- [x] Weryfikacja tokenu Bearer (Firebase Admin SDK) w Guardzie.
- [x] Middleware wyciągający User Context do requestu.

**Web Client:**
- [x] Integracja Firebase Client SDK (Google Auth Provider).
- [x] Zarządzanie sesją (Session Cookies) dla wsparcia SSR.
- [x] Przekierowanie do `/welcome` (Onboarding) po pierwszym logowaniu.

---

### US-CORE-02: Edycja Profilu
**Jako** Zalogowany Użytkownik
**Chcę** Zmienić swoją nazwę wyświetlaną i zdjęcie profilowe
**Aby** Inni członkowie zespołu łatwo mnie rozpoznawali

#### Kryteria Akceptacji
**Wspólne / Walidacja:**
- [ ] `displayName` nie może być pusty.
- [ ] `photoURL` musi być poprawnym formatem URL (lub ścieżką do zasobu).

**Backend API:**
- [x] `PATCH /users/me`: Obsługa aktualizacji obu pól (`displayName`, `photoURL`).
- [x] Zwrócenie zaktualizowanego modelu `User`.

**Web Client:**
- [ ] Formularz w ustawieniach profilu z podglądem avatara.
- [ ] Obsługa uploadu zdjęcia (lub wyboru z presetów - do doprecyzowania w fazie Storage) i aktualizacja URL.

---

## Epik 2: Zarządzanie Zespołem (Band Workspace)

### US-CORE-03: Tworzenie Zespołu (Onboarding)
**Jako** Użytkownik (nowy lub szukający nowej grupy)
**Chcę** Utworzyć nowy zespół (Workspace)
**Aby** Mieć dedykowaną, odseparowaną przestrzeń do pracy

#### Kryteria Akceptacji
**Wspólne / Logika Biznesowa:**
- [x] Utworzenie Zespołu jest transakcyjne: powstaje `Band` ORAZ `Member` (Admin) dla twórcy.
- [x] Nazwa zespołu jest wymagana.

**Backend API:**
- [x] `POST /bands`: Przyjmuje `name`, zwraca obiekt zespołu.
- [x] Endpoint weryfikuje, czy użytkownik jest zalogowany.

**Web Client:**
- [x] Ekran `/welcome` dostępny dla użytkowników bez zespołów.
- [x] Formularz tworzenia zespołu z walidacją nazwy.
- [x] Automatyczne przekierowanie do Dashboardu nowego zespołu po sukcesie.

---

### US-CORE-04: Przełączanie Zespołów (Workspace Switching)
**Status:** [~] (Częściowo - wymaga możliwości posiadania wielu zespołów)

**Jako** Muzyk grający w wielu projektach
**Chcę** Szybko przełączać się między zespołami bez wylogowywania
**Aby** Sprawnie zarządzać różnymi projektami w jednej sesji

#### Kryteria Akceptacji
**Wspólne / Logika Biznesowa:**
- [x] Aplikacja "pamięta" ostatnio wybrany zespół (np. Cookie `lastBandId` lub LocalStorage).
- [x] Dane w aplikacji są filtrowane po ID aktywnego zespołu.

**Backend API:**
- [x] `GET /users/me` zwraca listę `memberships` (zespołów, do których należę).
- [x] Endpointy (np. Events, Songs) weryfikują, czy user ma dostęp do `bandId` w parametrze.

**Web Client:**
- [x] Komponent `WorkspaceSwitcher` w Sidebarze (UI).
- [ ] Logika przełączania aktualizuje Cookie i odświeża widok.

---

## Epik 3: Członkostwo i Uprawnienia (Membership)

### US-CORE-05: Widok Zespołu (Lista Członków)
**Jako** Członek Zespołu
**Chcę** Widzieć listę wszystkich osób w zespole wraz z ich rolami
**Aby** Wiedzieć, kto ma dostęp do naszych materiałów

#### Kryteria Akceptacji
**Backend API:**
- [x] `GET /bands/:bandId`: Endpoint zwracający szczegóły zespołu ORAZ listę członków (`members`).
- [x] Response zawiera podstawowe dane użytkownika (avatar, nazwa) oraz jego rolę w tym zespole.
- [x] Zabezpieczenie: Tylko członkowie danego zespołu mają dostęp do tego zasobu.

**Web Client:**
- [x] Nowa pozycja w Menu Głównym: "Zespół" (`/band-management`).
- [x] Widok listy członków prezentujący Avatary, Imiona i Role.

---

### US-CORE-06: Zapraszanie przez Link
**Jako** Administrator Zespołu
**Chcę** Wygenerować i udostępnić link zaproszeniowy
**Aby** Nowi członkowie mogli łatwo dołączyć do zespołu bez ręcznego dodawania ich przeze mnie

#### Kryteria Akceptacji
**Wspólne / Logika Biznesowa:**
- [x] **Model Linku:** Zaproszenie to unikalny token URL ważny przez 7 dni od wygenerowania.
- [x] **Publiczny Dostęp:** Link może otworzyć każdy, ale akceptacja wymaga zalogowania.
- [x] **Licznik:** System zlicza, ile osób dołączyło korzystając z danego zaproszenia.

**Backend API:**
- [x] Nowy model w bazie: `BandInvitation` (pola: `token`, `expiresAt`, `usedCount`).
- [x] `POST /bands/:bandId/invitations`: Generuje nowy token ważny 7 dni.
- [x] `GET /invitations/:token`: Endpoint publiczny, zwraca informacje o zespole (nazwa) dla strony podglądu.
- [x] `POST /invitations/:token/accept`: Endpoint dla zalogowanego użytkownika. Dodaje go do `Member` i inkrementuje `usedCount`.

**Web Client:**
- [x] **Dla Admina:** Przycisk "Zaproś" na widoku `/band`.
- [x] **Modal Zaproszenia:**
    - Wyświetla wygenerowany link.
    - Przycisk "Kopiuj do schowka".
    - Informacja o czasie wygasania ("Wygasa za X dni").
    - Licznik użyć ("X osób dołączyło").
- [x] **Strona Odbiorcy (`/invite/[token]`):**
    - Landing page z nazwą zespołu.
    - Wymuszenie logowania/rejestracji jeśli użytkownik jest anonimowy.
    - Przycisk "Dołącz do zespołu".
    - Po sukcesie: Przekierowanie do Dashboardu tego zespołu.
