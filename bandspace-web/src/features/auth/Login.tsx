"use client";

import { AppCard, AppCardContent } from "@/components/AppCard";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";
import React from "react";

export const Login: React.FC = () => {
  const { loginWithGoogle, isLoading } = useAuth();

  return (
    <AppCard className="w-full border-slate-800 bg-[#0b1120]">
      <AppCardContent className="pt-10 pb-10 px-8">
        <div className="text-center mb-12 space-y-2">
          <div className="flex justify-center mb-2">
            <Logo size="2xl" />
          </div>
          <p className="text-muted-foreground text-sm">
            Zaloguj się do aplikacji za pomocą konta Google
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => loginWithGoogle()}
            disabled={isLoading}
            className="w-full bg-white text-slate-900 font-bold py-3 rounded-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-3 disabled:opacity-70 shadow-lg group h-12"
          >
            {isLoading ? (
              <Loader2 className="animate-spin text-slate-600" size={20} />
            ) : (
              <>
                <svg
                  className="w-5 h-5 group-hover:scale-110 transition-transform"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Kontynuuj z Google</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            Logując się akceptujesz{" "}
            <span className="text-slate-400 cursor-pointer hover:text-white transition-colors hover:underline">
              Regulamin
            </span>{" "}
            oraz{" "}
            <span className="text-slate-400 cursor-pointer hover:text-white transition-colors hover:underline">
              Politykę Prywatności
            </span>
            .
          </p>
        </div>
      </AppCardContent>
    </AppCard>
  );
};
