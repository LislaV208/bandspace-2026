import { cn } from "@/lib/utils";
import React from "react";

interface AppCardProps {
  children: React.ReactNode;
  className?: string;
}

interface AppCardHeaderProps {
  title: string;
  description?: string;
  className?: string;
  actions?: React.ReactNode;
}

export const AppCard: React.FC<AppCardProps> = ({ children, className }) => {
  return (
    <div className={cn("bg-card text-card-foreground border border-border rounded-xl overflow-hidden shadow-xl shadow-black/20", className)}>
      {children}
    </div>
  );
};

export const AppCardHeader: React.FC<AppCardHeaderProps> = ({
  title,
  description,
  className,
  actions
}) => {
  return (
    <div className={cn("p-6 border-b border-border/50 flex items-center justify-between", className)}>
      <div>
        <h3 className="text-lg font-bold text-foreground leading-none">
          {title}
        </h3>
        {description && (
          <p className="text-xs text-muted-foreground mt-1.5">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
};

export const AppCardContent: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return <div className={cn("p-6", className)}>{children}</div>;
};
