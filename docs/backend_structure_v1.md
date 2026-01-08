# Specyfikacja Techniczna Backendu v1 (BandSpace)

**Data:** 02.01.2026
**Status:** Zatwierdzony Stack Techniczny
**Cel:** Budowa solidnego API (NestJS) obsługującego aplikację Web (Next.js) oraz Mobile (Flutter).

---

## 1. Tech Stack (Zatwierdzony)

*   **Backend Framework:** **NestJS** (Node.js)
    *   Architektura modułowa, silne wsparcie dla TypeScript.
    *   Automatyczna dokumentacja API (Swagger/OpenAPI).
*   **Database:** **PostgreSQL** (np. hostowany na Supabase DB lub Neon)
*   **ORM:** **Prisma**
    *   Definicja schematu w `schema.prisma`.
    *   Type-safe client dla NestJS.
*   **Authentication:** **Firebase Auth**
    *   Obsługa Social Login (Google) + Email/Password.
    *   Weryfikacja tokenów (JWT) po stronie NestJS za pomocą `firebase-admin`.
*   **Storage (Audio/Files):** **Firebase Storage** (lub S3 Compatible)
    *   Zintegrowany z Auth, łatwy dostęp z Fluttera i Weba.
*   **Frontend (Web):** **Next.js** (App Router, Server Components)
*   **Mobile:** **Flutter** (Android/iOS)

---

## 2. Architektura API

1.  **REST API:** Podstawowa komunikacja z klientami (Web/Mobile).
2.  **Auth Guard:** Każdy request (poza publicznymi) musi zawierać `Authorization: Bearer <Firebase_ID_Token>`. NestJS weryfikuje token i wyciąga `uid` użytkownika.
3.  **Validation:** Użycie `class-validator` i `class-transformer` do walidacji danych wejściowych (DTO).

---

## 3. Schema Bazy Danych (Prisma)

### 3.1. Rdzeń (Użytkownicy i Zespoły)

```prisma
// Użytkownik (Mapowanie z Firebase Auth)
model User {
  id            String    @id // Firebase UID
  email         String    @unique
  displayName   String?
  photoURL      String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  memberships   Member[]  // Relacja do zespołów
}

// Zespół
model Band {
  id            String    @id @default(uuid())
  name          String
  // slug usunięty - identyfikacja po ID (Workspace Model)
  createdAt     DateTime  @default(now())

  members       Member[]
  songs         Song[]
  events        Event[]
}

// Członek zespołu (Rola)
model Member {
  id        String   @id @default(uuid())
  role      Role     @default(MEMBER)
  
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  
  bandId    String
  band      Band     @relation(fields: [bandId], references: [id])

  @@unique([userId, bandId])
}

enum Role {
  ADMIN   // Może edytować skład, usuwać zespół
  MEMBER  // Może dodawać utwory, edytować kalendarz
  GUEST   // Tylko odczyt
}
```

### 3.2. Muzyka (Repertuar)

```prisma
model Song {
  id            String        @id @default(uuid())
  title         String
  status        SongStatus    @default(IN_PROGRESS)
  bpm           Int?
  key           String?
  lyrics        String?       @db.Text
  
  bandId        String
  band          Band          @relation(fields: [bandId], references: [id])
  
  versions      SongVersion[]
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
}

model SongVersion {
  id            String      @id @default(uuid())
  name          String      // np. "V1", "Live recording"
  fileUrl       String      // URL do Storage
  type          VersionType @default(DEMO)
  changelog     String?
  
  songId        String
  song          Song        @relation(fields: [songId], references: [id])
  
  uploadedBy    String      // UID użytkownika
  createdAt     DateTime    @default(now())
}

enum SongStatus {
  SKETCH
  IN_PROGRESS
  READY
}

enum VersionType {
  DEMO
  REHEARSAL
  MIX
  MASTER
}
```

### 3.3. Kalendarz (Wydarzenia)

```prisma
model Event {
  id            String      @id @default(uuid())
  type          EventType
  name          String?     // Np. "Koncert w Starym Klasztorze"
  location      String?
  
  startDateTime DateTime
  endDateTime   DateTime?
  
  status        EventStatus @default(CONFIRMED)
  notes         String?     @db.Text

  bandId        String
  band          Band        @relation(fields: [bandId], references: [id])
}

enum EventType {
  CONCERT
  REHEARSAL
  STUDIO
  TRANSPORT
  OTHER
}

enum EventStatus {
  CONFIRMED
  TENTATIVE
  CANCELLED
}
```

---

## 4. Strategia Wdrożenia (Warstwowa)

Zamiast implementować wszystko naraz, budujemy system modułami.

### FAZA 1: CORE (Fundament)
**Cel:** Użytkownik może się zalogować, stworzyć zespół i zaprosić do niego kogoś innego.
1.  **Auth:** Integracja NestJS z Firebase Admin SDK (Guardy).
2.  **User:** Tworzenie profilu w bazie przy pierwszym loginie.
3.  **Band & Member:** CRUD Zespołu. Logika "Active Workspace".

### FAZA 2: MUZYKA (Value)
**Cel:** Zespół może wrzucać pliki i je odtwarzać.
1.  Modele `Song` i `SongVersion`.
2.  Integracja ze Storage.

### FAZA 3: KALENDARZ (Context)
**Cel:** Zespół może planować.
1.  Model `Event`.