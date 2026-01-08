# Moduł 2: MUZYKA (Serce Systemu)

## Wizja modułu
Moduł Muzyka to "Google Drive skrojony pod muzyków". Jest to centralne repozytorium twórczości zespołu, które wykracza poza zwykłe przechowywanie plików, oferując kontekst muzyczny, wersjonowanie i przestrzeń do merytorycznej dyskusji nad utworami.

### Główne odpowiedzialności
1.  **Repozytorium utworów (Song Library):** Katalogowanie utworów wraz z ich metadanymi (BPM, Tonacja, Status: Szkic -> W trakcie -> Gotowy).
2.  **Zarządzanie wersjami (Audio Versions):** Przechowywanie historii plików audio (Demo -> Mix -> Master) w sposób uporządkowany.
3.  **Baza tekstów (Lyrics):** Centralne miejsce dla tekstów utworów z możliwością ich edycji i podglądu.
4.  **Komunikacja kontekstowa:** Możliwość komentowania konkretnych utworów przez członków zespołu.

### Kluczowe Założenia UX
*   **Audio-First:** Odtwarzacz muzyczny jest zawsze dostępny (Sticky Player), niezależnie od tego, w jakiej części modułu znajduje się użytkownik.
*   **Context over Files:** Użytkownik nie szuka "pliku mp3", ale szuka "utworu", który posiada swoją historię i pliki.
*   **Szybki podgląd:** Tekst utworu i komentarze powinny być dostępne "jednym kliknięciem" z poziomu obszaru roboczego piosenki.

---

## Status implementacji
*   [x] Backend (NestJS) - *Modelowanie bazy danych, API CRUD, Obsługa wersji, Integracja Cloudflare R2*
*   [~] Frontend (Next.js) - *Widok biblioteki (x), Workspace utworu (x), Upload wersji (x), Player ( )*
*   [x] Przechowywanie plików - *Integracja z Cloudflare R2 (Signed URLs)*