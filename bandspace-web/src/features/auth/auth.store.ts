import {
  authService,
  loginWithGoogle,
  logout,
} from "@/features/auth/auth.service";
import { getErrorMessage } from "@/lib/errors";
import { BaseState, initialBaseState } from "@/types/base-store";
import { create } from "zustand";

export enum AuthStatus {
  AUTHENTICATED,
  UNAUTHENTICATED,
}

interface AuthState extends BaseState<AuthStatus> {
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  ...initialBaseState<AuthStatus>(),

  loginWithGoogle: async () => {
    try {
      set({ isLoading: true });

      await loginWithGoogle();
    } catch (error) {
      console.error(error);
      set({ isLoading: false, error: getErrorMessage(error) });
    }
  },
  logout: async () => {
    try {
      set({ isLoading: true });

      await logout();
    } catch (error) {
      set({ isLoading: false, error: getErrorMessage(error) });
    }
  },
}));

// --- "KONSTRUKTOR" ---
// Ten kod wykonuje się RAZ, w momencie gdy aplikacja importuje ten plik.

// 1. Sprawdzamy czy jesteśmy w przeglądarce (ważne dla Next.js/SSR!)
if (typeof window !== "undefined") {
  authService.onAuthStateChange((isAuthenticated) => {
    console.log("Auth State Change:", isAuthenticated);
    useAuthStore.setState({
      data: isAuthenticated
        ? AuthStatus.AUTHENTICATED
        : AuthStatus.UNAUTHENTICATED,
      isLoading: false,
    });
  });
}
