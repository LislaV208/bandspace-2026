import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppLoaderProps {
  className?: string;
  size?: number; // Opcjonalny rozmiar w px (domyślnie z klasy h-8 w-8 czyli 32px)
}

export const AppLoader: React.FC<AppLoaderProps> = ({ className, size }) => {
  return (
    <Loader2 
      className={cn("h-8 w-8 animate-spin text-brand-400", className)} 
      size={size}
    />
  );
};
