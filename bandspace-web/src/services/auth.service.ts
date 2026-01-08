import { auth } from "@/lib/firebase";
import {
  User as FirebaseUser,
  getIdToken,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";

// Instancja providera (prywatna dla modułu)
const googleProvider = new GoogleAuthProvider();

// --- Auth Initialization Logic ---
let isAuthReady = false;
const authReadyPromise = new Promise<void>((resolve) => {
  const unsubscribe = onAuthStateChanged(auth, () => {
    isAuthReady = true;
    resolve();
    unsubscribe();
  });
});

export const loginWithGoogle = async (): Promise<void> => {
  const result = await signInWithPopup(auth, googleProvider);
  const token = await result.user.getIdToken();

  // Exchange ID Token for Session Cookie
  await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken: token }),
  });
};

export const logout = async (): Promise<void> => {
  await signOut(auth);
  // Clear Session Cookie
  await fetch("/api/auth/logout", { method: "POST" });
};

export const onAuthStateChange = (
  callback: (user: FirebaseUser | null) => void
) => {
  return onAuthStateChanged(auth, callback);
};

export const getToken = async (): Promise<string | null> => {
  if (!isAuthReady) {
    await authReadyPromise;
  }
  
  const user = auth.currentUser;
  if (!user) return null;
  return getIdToken(user);
};
