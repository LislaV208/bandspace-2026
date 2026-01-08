# Wymagania funkcjonalne - Moduł 2: MUZYKA

Dokument definiuje User Stories oraz Kryteria Akceptacji (AC) dla modułu zarządzania twórczością muzyczną.

Legenda statusu:
- [ ] Do zrobienia
- [~] W trakcie
- [x] Zaimplementowane

---

## Epik 1: Biblioteka i metadane (Song Library)

### US-MUSIC-01: Tworzenie i lista utworów
**Jako** Członek zespołu
**Chcę** Mieć centralną listę wszystkich utworów zespołu
**Aby** Łatwo zarządzać naszym repertuarem

#### Kryteria akceptacji
- [x] Użytkownik może dodać nowy utwór, podając przynajmniej tytuł.
- [x] Każdy utwór posiada status: `Szkic` (Sketch), `W trakcie` (IN_PROGRESS), `Gotowy` (Ready).
- [x] Lista utworów pozwala na filtrowanie po statusie.
- [x] Utwór może posiadać opcjonalne metadane: BPM oraz Tonacja (Key).

---

## Epik 2: Zarządzanie audio (Versions)

### US-MUSIC-02: Wersjonowanie audio
**Jako** Muzyk / Producent
**Chcę** Wgrywać kolejne wersje utworu (np. demo, mix)
**Aby** Zespół mógł śledzić postęp prac i mieć dostęp do najnowszych plików

#### Kryteria akceptacji
- [x] Użytkownik może wgrać plik audio (MP3/WAV) do konkretnego utworu.
- [x] Każda wersja musi mieć określony typ (Demo, Próba, Mix, Master).
- [x] Przy wgrywaniu wersji użytkownik może dodać krótki opis zmian (Changelog).
- [ ] System wyświetla kto i kiedy dodał konkretną wersję.

---

## Epik 3: Teksty i komunikacja (Content)

### US-MUSIC-03: Tekst utworu (Lyrics)
**Jako** Tekściarz / Wokalista
**Chcę** Przechowywać i edytować tekst utworu bezpośrednio przy utworze
**Aby** Cały zespół miał dostęp do aktualnej wersji tekstu

#### Kryteria akceptacji
- [ ] Każdy utwór posiada dedykowane pole na tekst (Lyrics).
- [ ] Podgląd tekstu powinien obsługiwać formatowanie sekcji (np. nagłówki zwrotek/refrenów).
- [ ] Edycja tekstu powinna być możliwa w dedykowanym widoku/panelu.

---

## Epik 4: Odtwarzanie (Playback)

### US-MUSIC-04: Odtwarzacz Globalny (Sticky Player)
**Jako** Użytkownik BandSpace
**Chcę** Słuchać utworów podczas przeglądania aplikacji
**Aby** Móc jednocześnie analizować inne dane (np. kalendarz czy komentarze)

#### Kryteria Akceptacji
- [ ] Odtwarzacz jest widoczny na dole ekranu (Sticky Player) po uruchomieniu audio.
- [ ] Player pozwala na: Play/Pause, sterowanie głośnością, śledzenie postępu.
- [ ] Player wyświetla informacje o aktualnie odtwarzanym utworze i wersji.
- [ ] Zmiana podstrony nie przerywa odtwarzania (w obrębie modułu Muzyka).