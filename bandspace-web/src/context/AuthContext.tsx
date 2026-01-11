// "use client";

// import * as authService from "@/features/auth/auth.service";
// import * as userService from "@/services/user.service";
// import { User } from "@/types/user";
// import { usePathname, useRouter } from "next/navigation";
// import React, { createContext, useContext, useEffect, useState } from "react";

// interface AuthContextType {
//   user: User | null;
//   isLoading: boolean;
//   loginWithGoogle: () => Promise<void>;
//   logout: () => Promise<void>;
//   refreshUser: () => Promise<void>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider: React.FC<{
//   children: React.ReactNode;
//   initialUser: User | null;
// }> = ({ children, initialUser }) => {
//   // Initialize with server-provided state
//   const [user, setUser] = useState<User | null>(initialUser);
//   // If we have an initial state (null or User), we are not loading.
//   // We only set loading if we are performing an async action.
//   const [isLoading, setIsLoading] = useState(false);

//   const router = useRouter();
//   const pathname = usePathname();

//   const fetchUserData = async () => {
//     try {
//       const dbUser = await userService.getUserProfile();
//       setUser(dbUser);
//     } catch (error) {
//       console.error("Fetch User Error:", error);
//       setUser(null);
//     }
//   };

//   // 1. DATA SYNC EFFECT (Runs only once on mount)
//   useEffect(() => {
//     const unsubscribe = authService.onAuthStateChange(async (firebaseUser) => {
//       try {
//         if (firebaseUser) {
//           // Sync SDK state with Session Cookie
//           const token = await firebaseUser.getIdToken();
//           await fetch("/api/auth/login", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ idToken: token }),
//           });

//           await fetchUserData();
//         } else {
//           setUser(null);
//         }
//       } catch (error) {
//         console.error("Auth State Sync Error:", error);
//         setUser(null);
//       } finally {
//         setIsLoading(false);
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   // 2. REDIRECT EFFECT (Runs on state/route changes)
//   useEffect(() => {
//     if (!isLoading && user && pathname === "/login") {
//       router.replace("/");
//     }
//   }, [user, isLoading, pathname, router]);

//   const refreshUser = async () => {
//     setIsLoading(true);
//     await fetchUserData();
//     setIsLoading(false);
//   };

//   const loginWithGoogle = async () => {
//     try {
//       setIsLoading(true);
//       await authService.loginWithGoogle();
//     } catch (error) {
//       console.error("Login failed:", error);
//       setIsLoading(false);
//     }
//   };

//   const logout = async () => {
//     try {
//       setIsLoading(true);
//       await authService.logout();
//       router.push("/login");
//     } catch (error) {
//       console.error("Logout failed:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <AuthContext.Provider
//       value={{ user, isLoading, loginWithGoogle, logout, refreshUser }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error("useAuth must be used within an AuthProvider");
//   }
//   return context;
// };
