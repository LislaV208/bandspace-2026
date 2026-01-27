// components/AuthSync.tsx
"use client";

import { AppLoader } from "@/components/AppLoader";
import { api } from "@/lib/api-client";
import { isPublicRoute, LOGIN_ROUTE, ROOT_ROUTE } from "@/lib/routes";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo } from "react";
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
  const searchParams = useSearchParams();

  const status = useAuthSessionStore((s) => s.data);
  const loadProfile = useUserProfileStore((s) => s.loadProfile);
  const resetProfile = useUserProfileStore((s) => s.reset);
  const user = useUserProfileStore((s) => s.data);

  const returnToParam = useMemo(() => searchParams.get("returnTo"), [searchParams]);

  const getFullPath = () => {
    const query = searchParams.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  const getSafeReturnTo = (value: string | null) => {
    if (!value) return null;
    if (!value.startsWith("/") || value.startsWith("//")) return null;
    if (value === LOGIN_ROUTE) return null;
    return value;
  };

  useEffect(() => {
    initAuthSessionListener();
  }, []);

  useEffect(() => {
    api.setTokenProvider(() => authService.getToken());
    console.log("status", status);

    if (status === AuthStatus.AUTHENTICATED) {
      loadProfile();
    } else if (status === AuthStatus.UNAUTHENTICATED) {
      resetProfile();
      if (!isPublicRoute(pathname)) {
        const timeoutId = setTimeout(() => {
          const fullPath = getFullPath();
          const returnTo = encodeURIComponent(fullPath);
          router.replace(`${LOGIN_ROUTE}?returnTo=${returnTo}`);
        }, 0);
        return () => clearTimeout(timeoutId);
      }
    }
    return;
  }, [status, pathname, router, loadProfile, resetProfile, searchParams]);

  useEffect(() => {
    if (status !== AuthStatus.AUTHENTICATED || !user) return;
    if (pathname !== LOGIN_ROUTE) return;

    const safeReturnTo = getSafeReturnTo(returnToParam);
    const defaultRoute = user.memberships && user.memberships.length > 0 ? ROOT_ROUTE : "/welcome";
    const target = safeReturnTo ?? defaultRoute;

    router.replace(target);
  }, [status, user, pathname, returnToParam, router]);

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
