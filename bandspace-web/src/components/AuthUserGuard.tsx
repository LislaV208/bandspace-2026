// components/AuthSync.tsx
"use client";

import { AppLoader } from "@/components/AppLoader";
import { api } from "@/lib/api-client";
import { isPublicRoute, LOGIN_ROUTE, ROOT_ROUTE } from "@/lib/routes";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useUserProfileStore } from "@/features/user-profile/stores/user-profile.store";
import { authService } from "../features/auth/services/auth.service";
import {
  AuthStatus,
  initAuthSessionListener,
  useAuthSessionStore,
} from "../features/auth/stores/auth-session.store";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();

  const status = useAuthSessionStore((s) => s.data);
  const loadProfile = useUserProfileStore((s) => s.loadProfile);
  const resetProfile = useUserProfileStore((s) => s.reset);
  const user = useUserProfileStore((s) => s.data);

  useEffect(() => {
    initAuthSessionListener();
  }, []);

  
  useEffect(() => {
    api.setTokenProvider(() => authService.getToken());
    console.log("status", status);
    if (status === AuthStatus.AUTHENTICATED) {
      loadProfile();
      if (pathname === LOGIN_ROUTE) {
        const returnUrl = ROOT_ROUTE;
        router.replace(returnUrl);
      }
    } else if (status === AuthStatus.UNAUTHENTICATED) {
      resetProfile();
      if (!isPublicRoute(pathname)) {
        const timeoutId = setTimeout(() => {
          router.replace(LOGIN_ROUTE);
        }, 0);
        return () => clearTimeout(timeoutId);
      }
    }
    return;
  }, [status, pathname, router, loadProfile, resetProfile]);

  // 1. Jeśli stan jest nieznany (ładowanie początkowe) -> Loader
  if (status === null || (status === AuthStatus.AUTHENTICATED && !user)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <AppLoader />
      </div>
    );
  }

  // 2. NOWOŚĆ: Jeśli niezalogowany i trasa chroniona -> TEŻ Loader (lub null)
  // Nie pozwól wyrenderować "children" (Pulpitu), bo to powoduje błędy i "flash" treści
  // if (status === AuthStatus.UNAUTHENTICATED && !isPublicRoute(pathname)) {
  //   return (
  //     <div className="flex items-center justify-center min-h-screen">
  //       <AppLoader />
  //     </div>
  //   );
  // }

  // 3. Renderuj dzieci tylko jeśli user jest zalogowany LUB trasa jest publiczna
  return <>{children}</>;
}
