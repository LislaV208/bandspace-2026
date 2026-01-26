# Music Player — funkcjonalność i zachowanie (spec / przewodnik wdrożenia)

> Cel: zrozumieć UX i reguły działania playera jako muzyk/użytkownik, zanim zaczniemy implementację.

## 1) Kontekst użytkownika (mental model)
Muzyk pracuje na liście utworów i na szczegółach pojedynczego utworu. Player ma być **przewidywalny** i **spójny**:
- Gdy jestem w module „Muzyka”, player jest częścią tego modułu.
- Gdy wychodzę z modułu, muzyka **nie może grać w tle**.
- Gdy wchodzę w szczegóły utworu, oczekuję, że player „podąży” za aktualnym kontekstem.

## 2) Zasady nadrzędne (global rules)
1. **Zakres działania**: player działa tylko w module `/music`.
   - Wyjście do innego modułu **resetuje player** (stop + clear track + reset time).
2. **Autoplay zależy od poprzedniego stanu**:
   - Jeżeli coś grało → nowy wybór/zmiana utworu **automatycznie gra**.
   - Jeżeli nic nie grało → nowy wybór/zmiana utworu **ustawia track, ale nie gra**.
3. **Preferuj ostatnią wersję**:
   - Player zawsze startuje od `latestVersion` utworu (jeśli jest).
   - Jeśli brak wersji → track nie może zostać ustawiony (lub ustawiony jako „brak pliku”).

## 3) Zachowania w konkretnych kontekstach

### A) Widok listy (`/music`)
**Akcje**
- Klik „play” na utworze:
  - Ustawia track = ten utwór (latestVersion)
  - Startuje odtwarzanie.

- Klik „pause” na aktualnym utworze:
  - Zatrzymuje odtwarzanie, track zostaje.

- **Next/Prev**:
  - Przechodzi do następnego/poprzedniego utworu w **aktualnej kolejności listy**.
  - Jeżeli player grał → kolejny utwór **gra automatycznie**.
  - Jeżeli player był w pauzie → kolejny utwór **ustawiony, ale bez autoplay**.

### B) Widok szczegółów (`/music/:id`)
**Wejście na stronę utworu**:
- Jeśli coś aktualnie gra → **automatycznie zaczyna grać** `latestVersion` tego utworu.
- Jeśli nic nie gra → ustawia track na `latestVersion`, **bez autoplay**.
- Jeśli brak wersji → track nie ustawiany (player pokazuje „brak utworu”).

**Next/Prev na szczegółach**:
- Zmienia utwór **i** nawigację URL na następny/poprzedni utwór.
- Autoplay zależny od stanu (jak wyżej).

### C) Wyjście z modułu „Muzyka”
- Player **znika** i audio **zatrzymuje się**.
- Reset: `currentTrack = null`, `isPlaying = false`, `currentTime = 0`, `duration = 0`.

## 4) Edge‑cases do uwzględnienia
1. **Utwory bez wersji**:
   - „Play” powinien być disabled.
   - Next/Prev **pomija** utwory bez wersji (albo zatrzymuje się na pierwszym bez wersji — do decyzji).

2. **Filtrowanie listy**:
   - Next/Prev na `/music` powinny respektować **aktualny filtr** (jeśli filtr nie jest „Wszystkie”).

3. **Brak listy / jeszcze nie załadowana**:
   - Next/Prev powinien być disabled.

4. **Zmiana zespołu**:
   - Player reset (to inny kontekst muzyki).

5. **Brak latestVersion, ale wersje istnieją**:
   - Jeśli API nie zwraca `latestVersion`, fallback na ostatnią wersję z `versions`.

6. **Odtwarzanie zakończone**:
   - Na razie **brak autoodtwarzania**. W przyszłości pojawi się przełącznik usera (domyślnie: wyłączone).

## 5) Proponowane decyzje (do potwierdzenia)
- **Czy next/prev na list view ma pomijać utwory bez wersji?**
  Propozycja: **tak** (unikamy „pustego” tracka).

- **Kolejność next/prev**:
  Propozycja: używać **aktualnej kolejności listy** (tak jak widzi użytkownik).

- **Po wejściu w szczegóły utworu**:
  Propozycja: zawsze ustawia track na `latestVersion`, ale autoplay zależnie od stanu.

## 6) Potencjalna architektura logiki (zarys, bez kodu)
- `music-player.store` powinien znać:
  - `currentTrack`, `isPlaying`, `currentTime`, `duration`
  - `context` ("list" | "detail" | null)
  - `playlist` (array songIds) + `currentIndex`
- Funkcje sterujące:
  - `setPlaylist(songs, source)`
  - `setTrackFromSong(songId, autoplay)`
  - `next()` / `prev()` (bazując na playlist i edge‑case)
  - `reset()` (wyjście z modułu)

## 7) Checklist do implementacji (później)
- [ ] reset playera przy wyjściu z `/music`
- [ ] next/prev działają w list view + respectują filtr
- [ ] wejście w detail ustawia track zgodnie z zasadą autoplay
- [ ] next/prev w detail zmienia URL i track
- [ ] obsługa utworów bez wersji

---

Jeśli coś z założeń jest nieprecyzyjne albo niezgodne z Twoją wizją — poprawimy przed implementacją.
