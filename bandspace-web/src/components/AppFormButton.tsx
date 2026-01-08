'use client';

import React from 'react';
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface AppFormButtonProps extends ButtonProps {
  isLoading?: boolean;
}

export const AppFormButton = ({
  children,
  isLoading,
  className,
  disabled,
  type = "submit", // Default for forms
  ...props
}: AppFormButtonProps) => {
  return (
    <Button
      type={type}
      className={cn(
        "h-12 w-full text-base font-bold transition-all shadow-md cursor-pointer", // Added w-full
        !props.variant && "bg-brand-600 hover:bg-brand-500 text-white",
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
