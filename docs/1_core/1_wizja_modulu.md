# Moduł 1: CORE (Fundament Systemu)

## Wizja Modułu
Moduł Core jest fundamentem, na którym opiera się cała aplikacja. Nie dostarcza on bezpośredniej wartości "muzycznej" (nie gra muzyki), ale umożliwia istnienie cyfrowej reprezentacji użytkownika i zespołu.

### Główne Odpowiedzialności
1.  **Tożsamość (Auth & User):** Kim jestem? (Logowanie, Profil).
2.  **Organizacja (Band):** Gdzie jestem? (Tworzenie zespołu, Workspace).
3.  **Przynależność (Membership):** Jaką mam rolę? (Admin/Członek, Zaproszenia).

### Kluczowe Założenia UX
*   **Zero-Friction Onboarding:** Po rejestracji użytkownik musi albo stworzyć zespół, albo zostać do niego zaproszony. Nie może wylądować w "pustce".
*   **Workspace Switching:** Łatwe przełączanie się między zespołami bez wylogowywania.

---

## Status Implementacji
*   [x] Backend (NestJS) - *Core Logic (Auth, Users, Bands, Memberships)*
*   [x] Frontend (Next.js) - *Auth Shell, Session Cookies, Workspace Context*
*   [x] Frontend (Next.js) - *Onboarding UI & Zero-Flash Hydration*
*   [ ] Mobile (Flutter)
