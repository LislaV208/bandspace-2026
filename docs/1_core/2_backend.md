# Core Module: Backend Spec (NestJS)

## Status Implementacji
- [x] Konfiguracja bazy danych (Prisma 7 + PostgreSQL + Driver Adapters).
- [x] Autentykacja (Firebase Admin SDK + Passport Bearer Strategy).
- [x] Zarządzanie Użytkownikami (Users Module).
- [x] Zarządzanie Zespołami (Band Module).

## Decyzje Architektoniczne

### 1. Autentykacja i Rejestracja
Zrezygnowano z tradycyjnych endpointów `POST /auth/login` czy `POST /register`.
*   **Mechanizm:** Token-Based Authentication (Bearer).
*   **Flow:** Klient loguje się w Firebase (Frontend), uzyskuje token, a następnie odpytuje API.
*   **Auto-Rejestracja:** Przy każdym zapytaniu zweryfikowany token jest sprawdzany. Jeśli użytkownik nie istnieje w bazie PostgreSQL, jest tworzony automatycznie ("Just-in-Time Provisioning").
*   **Synchronizacja Danych:**
    *   **Pierwsze logowanie:** Pobieramy `email`, `displayName`, `photoURL` z Firebase.
    *   **Kolejne logowania:** Aktualizujemy **tylko** `email` (dla bezpieczeństwa). `displayName` i `photoURL` nie są nadpisywane, aby szanować zmiany wprowadzone przez użytkownika wewnątrz aplikacji (User Choice > External Provider Data).

### 2. Warstwa Modeli Domenowych (Domain Models)
W celu uniknięcia wycieku szczegółów implementacji ORM (Prisma) do warstwy prezentacji (Controllers), wprowadzono warstwę Modeli Domenowych.
*   **Zasada:** Serwisy mapują surowe dane z bazy na czyste modele (np. `UserModel`, `BandModel`).
*   **Zaleta:** Kontrolery operują na stabilnych modelach biznesowych. Zmiana kształtu zapytania w bazie nie wpływa bezpośrednio na kontrakt API, o ile model pozostaje spójny.
*   **Transformacja:** Wykorzystanie `class-transformer` do mapowania i enkapsulacji logiki (np. wyliczanie pól, ukrywanie technicznych ID).

### 3. Dostęp do Danych (Service as Repository)
W początkowej fazie projektu (Core) stosujemy uproszczony wzorzec, w którym Serwisy (np. `UsersService`) pełnią jednocześnie rolę Repozytoriów.
*   **Uzasadnienie:** Prisma Client zapewnia wysoki poziom abstrakcji i bezpieczeństwo typów.
*   **Plan:** Wydzielenie Repozytoriów nastąpi tylko w przypadku znacznego skomplikowania logiki zapytań.

## API Endpoints (Zaimplementowane)

### Users (Profil & Context)
*   `GET /users/me` - Pobiera profil zalogowanego użytkownika **wraz z listą jego członkostw (memberships) i przypisanych zespołów (bands)**. Jest to główny punkt startowy dla frontendu do ustalenia kontekstu (workspace).
*   `PATCH /users/me` - Pozwala zaktualizować `displayName` oraz `photoURL`.

### Bands (Workspaces)
*   `POST /bands` - Utworzenie nowego zespołu. Automatycznie tworzy rekord `Member` z rolą `ADMIN` dla twórcy (w transakcji).
*   `GET /bands` - Lista wszystkich zespołów, do których należy zalogowany użytkownik (zwraca `BandModel[]`).

## API Endpoints (Planowane)

### Members & Invitations
*   `POST /bands/:id/invitations` - Zaproszenie nowego członka (przez email).
*   `DELETE /bands/:id/members/:userId` - Usunięcie z zespołu (wymaga ADMIN lub self-remove).
