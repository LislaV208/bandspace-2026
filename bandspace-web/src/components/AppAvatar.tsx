import React from 'react';
import { cn } from '@/lib/utils';

interface AppAvatarProps {
  src?: string | null;
  alt?: string;
  fallback: string;
  className?: string;
}

export const AppAvatar: React.FC<AppAvatarProps> = ({ src, alt, fallback, className }) => {
  return (
    <div className={cn(
      "relative flex shrink-0 overflow-hidden rounded-full h-10 w-10 border border-slate-700 bg-slate-800",
      className
    )}>
      {src ? (
        <img
          src={src}
          alt={alt || "Avatar"}
          className="aspect-square h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-slate-300 font-medium">
          {fallback.toUpperCase()}
        </div>
      )}
    </div>
  );
};