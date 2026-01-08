"use client";

import { Edit2 } from "lucide-react";
import React from "react";
import { AppActionButton, AppActionButtonProps } from "./AppActionButton";
import { cn } from "@/lib/utils";

export const EditButton: React.FC<AppActionButtonProps> = ({
  className,
  ...props
}) => {
  return (
    <AppActionButton
      variant="outline"
      className={cn(
        "h-8 w-8 p-0 text-slate-400 hover:text-white border-slate-800 bg-slate-900/50",
        className
      )}
      title="Edytuj"
      {...props}
    >
      <Edit2 size={14} />
    </AppActionButton>
  );
};
