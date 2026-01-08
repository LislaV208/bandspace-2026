import React from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppErrorMessageProps {
  message?: string | null;
  className?: string;
}

export const AppErrorMessage: React.FC<AppErrorMessageProps> = ({ message, className }) => {
  if (!message) return null;

  return (
    <div className={cn(
      "p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400 text-sm",
      className
    )}>
      <AlertTriangle size={16} className="shrink-0" />
      <span>{message}</span>
    </div>
  );
};
