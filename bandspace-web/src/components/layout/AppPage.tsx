import { cn } from "@/lib/utils";
import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppLoadingContent } from "../AppLoadingContent";

interface AppPageProps {
  children: React.ReactNode;
  title: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
  backHref?: string;
  className?: string;
  isLoading?: boolean;
  error?: string | null;
}

export const AppPage: React.FC<AppPageProps> = ({
  children,
  title,
  subtitle,
  icon,
  actions,
  meta,
  backHref,
  className,
  isLoading = false,
  error,
}) => {
  return (
    <div className={cn("relative h-full flex flex-col", className)}>
      {/* Header Section */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-start gap-4">
            {/* Przycisk powrotu - teraz wycentrowany względem linii tytułu */}
            {backHref && (
              <Link 
                href={backHref}
                className="flex items-center justify-center h-9 w-9 -ml-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors flex-shrink-0"
              >
                <ArrowLeft size={24} />
              </Link>
            )}
            
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-3 min-h-[36px]">
                {icon && <span className="text-brand-500">{icon}</span>}
                <div className="text-2xl font-bold text-white flex items-center gap-3">
                  {typeof title === 'string' ? <h2>{title}</h2> : title}
                </div>
              </div>
              
              {(subtitle || meta) && (
                <div className="mt-1 flex flex-wrap items-center gap-3 text-slate-400 text-sm pl-0.5">
                  {subtitle && <span>{subtitle}</span>}
                  {subtitle && meta && <span className="w-1 h-1 rounded-full bg-slate-600" />}
                  {meta}
                </div>
              )}
            </div>
          </div>

          {actions && <div className="flex items-center gap-2 self-end md:self-auto">{actions}</div>}
        </div>
      </div>

      {/* Content Body */}
      <div className="flex-1 min-h-0 relative"> 
        <AppLoadingContent isLoading={isLoading} error={error}>
          {children}
        </AppLoadingContent>
      </div>
    </div>
  );
};
