"use client";

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface AppDialogProps {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  contentClassName?: string;
  // Opcjonalnie możemy pozwolić na kontrolowanie stanu z zewnątrz, 
  // ale domyślnie jest self-contained.
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const AppDialog: React.FC<AppDialogProps> = ({
  trigger,
  title,
  description,
  children,
  contentClassName,
  open,
  onOpenChange,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        className={cn(
          "bg-[#0F172A] border-slate-800 text-white sm:max-w-[425px]",
          contentClassName
        )}
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">{title}</DialogTitle>
          {description && (
            <DialogDescription className="text-slate-400">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        <div className="mt-4">{children}</div>
      </DialogContent>
    </Dialog>
  );
};
