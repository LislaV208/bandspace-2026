# Music Module: Frontend Spec (Next.js)

## Architektura (Feature-Based)

Moduł Muzyka będzie zlokalizowany w `src/features/music/`.

### Główne komponenty
*   [x] `MusicLibrary`: Główny kontener listy utworów z filtrowaniem.
*   [ ] `SongWorkspace`: Widok szczegółowy utworu (Dashboard piosenki).
*   [ ] `StickyPlayer`: Globalny komponent odtwarzacza (montowany w `MainLayout`).
*   [ ] `LyricsPanel`: Wysuwany boczny panel (Slide-over) do pracy nad tekstem.
*   [ ] `VersionList`: Tabela/lista wersji audio wewnątrz Workspace'u.

### Zarządzanie Stanem
*   **AudioState:** Globalny kontekst lub hook (`usePlayer`) zarządzający aktualnie odtwarzanym utworem, stanem play/pause i progressem.
*   **MusicContext:** Zarządzanie listą utworów i aktywnym utworem w obrębie modułu.

## Interakcje i UX
1.  **Seamless Navigation:** Przejście między listą a workspace'em nie powinno przerywać odtwarzania audio.
2.  **Optimistic Updates:** Dodawanie komentarzy lub zmiana statusu utworu powinna być widoczna natychmiastowo na UI (z późniejszą synchronizacją z serwerem).
3.  **Visual Feedback:** Aktywny (odtwarzany) utwór powinien być wyróżniony na liście biblioteki.

## Integracja ze Storage
Frontend będzie używał SDK dostawcy lub bezpośrednich URL-i do odtwarzania plików audio. Komponenty muszą obsługiwać stany ładowania (buffering) oraz błędy odtwarzania.
