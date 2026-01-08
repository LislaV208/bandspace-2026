import { cn } from "@/lib/utils";
import React from "react";
import { AppErrorMessage } from "./AppErrorMessage";
import { AppLoader } from "./AppLoader";

interface AppLoadingContentProps {
  isLoading: boolean;
  error?: string | null;
  children: React.ReactNode;
  className?: string;
  minHeight?: string;
  duration?: number; // Czas w ms
  curve?: string; // Klasa Tailwind dla timing function (np. 'ease-in-out')
}

export const AppLoadingContent: React.FC<AppLoadingContentProps> = ({
  isLoading,
  error,
  children,
  className,
  minHeight = "min-h-[200px]",
  duration = 300,
  curve = "ease-in-out",
}) => {
  return (
    <div
      className={cn("relative", isLoading || error ? minHeight : "", className)}
    >
      {/* WARSTWA 1: LOADER */}
      <div
        style={{ transitionDuration: `${duration}ms` }}
        className={cn(
          "absolute inset-0 flex items-start justify-center pt-20 z-10 transition-opacity",
          curve,
          isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <AppLoader />
      </div>

      {/* WARSTWA 2: TREŚĆ (LUB BŁĄD) */}
      <div
        style={{ transitionDuration: `${duration}ms` }}
        className={cn(
          "transition-opacity",
          curve,
          isLoading ? "opacity-0" : "opacity-100"
        )}
      >
        {error ? <AppErrorMessage message={error} /> : children}
      </div>
    </div>
  );
};
