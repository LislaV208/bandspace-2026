'use client';

import React from 'react';
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface AppActionButtonProps extends ButtonProps {
  isLoading?: boolean;
}

export const AppActionButton = ({
  children,
  isLoading,
  className,
  disabled,
  type = "button", // Default for actions
  variant,
  ...props
}: AppActionButtonProps) => {
  return (
    <Button
      type={type}
      variant={variant}
      className={cn(
        "font-medium transition-all shadow-sm cursor-pointer", 
        !variant && "bg-brand-600 hover:bg-brand-500 text-white shadow-brand-900/20", 
        className
      )}
      disabled={isLoading || disabled}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </Button>
  );
};
