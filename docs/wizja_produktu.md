# Wizja Produktu: BandSpace

**Status:** Faza Walidacji / Planowania (Styczeń 2026)
**Typ:** Platforma SaaS (Web & Mobile)

---

## 1. Motywacja i Problem

### Dlaczego to robię?
Jako muzyk z wieloletnim stażem wiem, że zarządzanie zespołem to chaos. Pliki są na Google Drive, rozmowy na Messengerze, a ustalanie terminów prób to koszmar. Istniejące narzędzia są albo zbyt ogólne (Drive, Dropbox), albo zbyt skomplikowane i drogie dla typowej kapeli.

### Problem ("Dlaczego teraz?")
Zespoły muzyczne potrzebują **jednego, dedykowanego miejsca**, które łączy:
1.  **Storage plików audio** (z możliwością komentowania wersji).
2.  **Kalendarz** (trasa, próby, dostępność).
3.  **Bazę wiedzy** (teksty, ridery, umowy).

---

## 2. Rozwiązanie: "System Operacyjny dla Zespołu"

BandSpace to **współdzielony workspace**, w którym zespół "żyje". Użytkownik loguje się raz i ma dostęp do wszystkiego, co dotyczy jego kapeli.

### Kluczowe Wartości
*   **Context-Aware:** Aplikacja wie, że jesteś muzykiem. Odtwarzacz jest zawsze pod ręką. Pliki mają metadane muzyczne (BPM, Tonacja).
*   **Workspace Model:** Jeden użytkownik może należeć do wielu zespołów (np. "Kabanos" i "Projekt Solowy") i przełączać się między nimi jednym kliknięciem.
*   **Mobile First Experience:** Mimo że zaczynamy od Weba, docelowo aplikacja musi działać idealnie w kieszeni (w trasie, na próbie).

---

## 3. Struktura Modułowa (Roadmapa)

Budujemy aplikację warstwami, aby szybko dowozić wartość.

### FAZA 1: CORE (Fundament)
*   **Cel:** Zalogowanie się, utworzenie "przestrzeni" zespołu i zaproszenie ludzi.
*   **Funkcje:** Auth, Profile, Zarządzanie Zespołem (Members, Roles).

### FAZA 2: MUZYKA (Serce)
*   **Cel:** "Google Drive, ale lepszy".
*   **Funkcje:** Upload plików, wersjonowanie (v1, v2), odtwarzacz, komentarze.

### FAZA 3: KALENDARZ (Logistyka)
*   **Cel:** "Kiedy gramy?".
*   **Funkcje:** Wydarzenia (Koncert, Próba), statusy obecności.

### FAZA 4 (Przyszłość): FINANSE & WIEDZA
*   **Pomysły:** Rozliczenia trasy, baza tekstów piosenek, setlisty.

---

## 4. Strategia Techniczna

*   **Backend:** NestJS + Prisma + PostgreSQL.
*   **Frontend:** Next.js (App Router).
*   **Mobile:** Flutter.
*   **Auth:** Firebase Auth.
