import { authService } from "@/features/auth/services/auth.service";
import { getErrorMessage } from "@/lib/errors";
import { BaseState, initialBaseState } from "@/types/base-store";
import { create } from "zustand";

export enum AuthStatus {
  AUTHENTICATED,
  UNAUTHENTICATED,
}

interface AuthSessionState extends BaseState<AuthStatus> {
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthSessionStore = create<AuthSessionState>((set) => ({
  ...initialBaseState<AuthStatus>(),

  loginWithGoogle: async () => {
    try {
      set({ isLoading: true, error: null });
      await authService.loginWithGoogle();
      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false, error: getErrorMessage(error) });
    }
  },

  logout: async () => {
    try {
      set({ isLoading: true, error: null });
      await authService.logout();
      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false, error: getErrorMessage(error) });
    }
  },
}));

let listenerInitialized = false;

export const initAuthSessionListener = () => {
  if (listenerInitialized || typeof window === "undefined") return;
  listenerInitialized = true;

  authService.onAuthStateChange((isAuthenticated) => {
    useAuthSessionStore.setState({
      data: isAuthenticated ? AuthStatus.AUTHENTICATED : AuthStatus.UNAUTHENTICATED,
      isLoading: false,
      error: null,
    });
  });
};
