import { authApi } from "@/features/auth/api/auth.api";
import { auth } from "@/lib/firebase";
import {
  getIdToken,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  Unsubscribe,
  User as FirebaseUser,
} from "firebase/auth";

const googleProvider = new GoogleAuthProvider();

export const authService = {
  loginWithGoogle: async (): Promise<void> => {
    const result = await signInWithPopup(auth, googleProvider);
    const token = await result.user.getIdToken();
    
    await authApi.login({ idToken: token });
  },

  logout: async (): Promise<void> => {
    await signOut(auth);
    await authApi.logout();
  },

  onAuthStateChange: (callback: (isAuthenticated: boolean) => void): Unsubscribe =>
    onAuthStateChanged(auth, async (user: FirebaseUser | null) => {
      if (user) {
        const token = await user.getIdToken();
        await authApi.login({ idToken: token });
      }
      callback(!!user);
    }),

  getToken: async (): Promise<string | null> => {
    const user = auth.currentUser;
    if (!user) return null;
    
    return getIdToken(user);
  },
};
