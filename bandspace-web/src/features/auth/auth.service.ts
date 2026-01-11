import { auth } from "@/lib/firebase";
import {
  User as FirebaseUser,
  getIdToken,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  Unsubscribe,
} from "firebase/auth";

const googleProvider = new GoogleAuthProvider();

export const loginWithGoogle = async (): Promise<void> => {
  const result = await signInWithPopup(auth, googleProvider);
  const token = await result.user.getIdToken();

  await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken: token }),
  });
};

export const logout = async (): Promise<void> => {
  await signOut(auth);

  await fetch("/api/auth/logout", { method: "POST" });
};

export const onAuthStateChange = (
  callback: (user: FirebaseUser | null) => void
) => {
  return onAuthStateChanged(auth, callback);
};

export const getToken = async (): Promise<string | null> => {
  await auth.authStateReady();

  const user = auth.currentUser;
  if (!user) return null;
  return getIdToken(user);
};

export const authService = {
  loginWithGoogle: async (): Promise<void> => {
    const result = await signInWithPopup(auth, googleProvider);
    const token = await result.user.getIdToken();

    await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: token }),
    });
  },
  logout: async (): Promise<void> => {
    await signOut(auth);

    await fetch("/api/auth/logout", { method: "POST" });
  },
  onAuthStateChange: (
    callback: (isAuthenticated: boolean) => void
  ): Unsubscribe => {
    return onAuthStateChanged(auth, async (user) => {
      if (user) {
        const token = await user.getIdToken();

        await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken: token }),
        });
      }

      callback(!!user);
    });
  },
  getToken: async (): Promise<string | null> => {
    const user = auth.currentUser;
    if (!user) return null;

    return getIdToken(user);
  },
};
