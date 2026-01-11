export const LOGIN_ROUTE = "/login";
export const ROOT_ROUTE = "/";
export const SESSION_COOKIE_NAME = "session"; // Przenieś to tutaj lub importuj z constants

// Definicja tras publicznych (exact match)
const PUBLIC_PATHS = [LOGIN_ROUTE, "/register", "/forgot-password"];

// Definicja prefiksów tras publicznych (startsWith)
const PUBLIC_PREFIXES = [
  "/invite",
  "/api",
  "/_next",
  "/static",
  "/favicon.ico",
];

/**
 * Checks if the given path is publicly accessible without authentication
 */
export const isPublicRoute = (path: string): boolean => {
  // 1. Sprawdź dokładne dopasowanie
  if (PUBLIC_PATHS.includes(path)) {
    return true;
  }

  // 2. Sprawdź prefiksy
  if (PUBLIC_PREFIXES.some((prefix) => path.startsWith(prefix))) {
    return true;
  }

  // 3. Sprawdź pliki (z kropką, np. image.png, style.css)
  // Uwaga: To logiczne uproszczenie z Twojego kodu
  if (path.includes(".")) {
    return true;
  }

  return false;
};
