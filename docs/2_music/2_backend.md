# Music Module: Backend Spec (NestJS)

## Architektura i Decyzje

### 1. Modele Domenowe (Domain Models)
Zgodnie z konwencją projektu, moduł Muzyka operuje na modelach domenowych:
*   `SongModel`: Metadane utworu + `latestVersion`.
*   `SongVersionModel`: Reprezentuje plik audio z podpisanym adresem URL.
*   `SongVersionAuthorModel`: Lekki model autora wersji (zastąpił pełny UserModel).

### 2. Zarządzanie plikami (Storage Strategy)
Zastosowano **Cloudflare R2** z wzorcem **Presigned URLs**. 
*   Backend generuje linki `PUT` do bezpośredniego uploadu z przeglądarki.
*   Backend generuje linki `GET` (ważne 1h) do bezpiecznego odsłuchu plików.

### 3. Bezpieczeństwo
Dostęp do utworów i wersji plików jest walidowany na poziomie członkostwa w zespole (`bandId`).

## API Endpoints

### Songs (Utwory)
*   [x] `GET /bands/:bandId/songs` - Lista utworów z `latestVersion`.
*   [x] `POST /bands/:bandId/songs` - Utworzenie utworu.
*   [x] `GET /bands/:bandId/songs/:id` - Szczegóły utworu.
*   [x] `PATCH /bands/:bandId/songs/:id` - Edycja metadanych.
*   [x] `DELETE /bands/:bandId/songs/:id` - Usunięcie utworu.

### Audio Versions (Wersje)
*   [x] `POST /bands/:bandId/songs/upload-url` - Link do uploadu pliku.
*   [x] `POST /bands/:bandId/songs/:id/versions` - Rejestracja wersji w DB.
*   [x] `GET /bands/:bandId/songs/:id/versions` - Pełna historia wersji.

### Comments (Komentarze)
*   [ ] `GET /bands/:bandId/songs/:songId/comments` - Planowane.
*   [ ] `POST /bands/:bandId/songs/:songId/comments` - Planowane.