'use client';

import React from 'react';
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  error,
  id,
  className,
  containerClassName,
  ...props
}) => {
  return (
    <div className={cn("space-y-2 w-full", containerClassName)}>
      {label && (
        <Label htmlFor={id} className="text-slate-300 font-medium">
          {label}
        </Label>
      )}
      <input
        id={id}
        className={cn(
          "flex h-12 w-full rounded-md border border-slate-700 bg-slate-950 px-4 py-2 text-base text-white transition-all outline-none",
          "placeholder:text-slate-500",
          "focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "autofill:bg-slate-950 autofill:[-webkit-text-fill-color:white] [transition:background-color_5000s_ease-in-out_0s]",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500/50",
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-xs text-red-500 font-medium animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};
