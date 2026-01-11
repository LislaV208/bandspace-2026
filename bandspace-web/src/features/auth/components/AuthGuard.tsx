// components/AuthSync.tsx
"use client";

import { AppLoader } from "@/components/AppLoader";
import { api } from "@/lib/api-client";
import { isPublicRoute, LOGIN_ROUTE, ROOT_ROUTE } from "@/lib/routes";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { authService } from "../auth.service";
import { AuthStatus, useAuthStore } from "../auth.store";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  // const searchParams = useSearchParams();

  const status = useAuthStore((s) => s.data);

  // useEffect(() => {
  // api.setTokenProvider(() => authService.getToken());

  //   // Nie rób nic, póki ładujemy stan (żeby nie wywalić usera przypadkiem)
  //   if (isLoading) return;

  //   const isPublic = isPublicRoute(pathname);

  //   // SCENARIUSZ 1: Użytkownik ZALOGOWANY
  //   if (status == AuthStatus.AUTHENTICATED) {
  //     // Jeśli jest na stronie logowania -> wyślij na Dashboard (lub returnUrl)
  //     if (pathname === LOGIN_ROUTE) {
  //       // const returnUrl = searchParams.get("returnUrl") || ROOT_ROUTE;
  //       const returnUrl = ROOT_ROUTE;
  //       router.replace(returnUrl);
  //     }
  //   }
  //   // SCENARIUSZ 2: Użytkownik NIEZALOGOWANY
  //   else {
  //     // Jeśli próbuje wejść na trasę chronioną -> wyślij na Login
  //     if (!isPublic) {
  //       // EncodeURIComponent jest ważny, żeby nie popsuć URL
  //       router.replace(
  //         // `${LOGIN_ROUTE}?returnUrl=${encodeURIComponent(pathname)}`
  //         `${LOGIN_ROUTE}`
  //       );
  //     }
  //   }
  // }, [status, isLoading, pathname, router, searchParams]);
  useEffect(() => {
    api.setTokenProvider(() => authService.getToken());

    //   // Nie rób nic, póki ładujemy stan (żeby nie wywalić usera przypadkiem)
    // if (isLoading) return;

    // const isPublic = isPublicRoute(pathname);

    // console.log(status, isLoading);

    console.log("AuthGuard useEffect");

    if (status == AuthStatus.AUTHENTICATED) {
      console.log("status == AuthStatus.AUTHENTICATED");
      // Jeśli jest na stronie logowania -> wyślij na Dashboard (lub returnUrl)
      if (pathname === LOGIN_ROUTE) {
        console.log("pathname === LOGIN_ROUTE");
        // const returnUrl = searchParams.get("returnUrl") || ROOT_ROUTE;
        const returnUrl = ROOT_ROUTE;
        router.replace(returnUrl);
        // console.log("redirect to dashboard");
      }
    } else {
      console.log("status == AuthStatus.UNAUTHENTICATED");
      // Jeśli próbuje wejść na trasę chronioną -> wyślij na Login
      if (!isPublicRoute(pathname)) {
        console.log("!isPublicRoute(pathname)");
        // EncodeURIComponent jest ważny, żeby nie popsuć URL
        //   // `${LOGIN_ROUTE}?returnUrl=${encodeURIComponent(pathname)}`
        const timeoutId = setTimeout(() => {
          router.replace(LOGIN_ROUTE);
        }, 0); // Krótkie opóźnienie (nawet 0 często działa, 100 jest bezpieczne)

        return () => clearTimeout(timeoutId);
      }
    }
  }, [status, pathname, router]);

  // 1. Jeśli stan jest nieznany (ładowanie początkowe) -> Loader
  if (status === null) {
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
