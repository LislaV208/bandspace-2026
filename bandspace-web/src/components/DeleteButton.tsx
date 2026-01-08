"use client";

import { Trash2 } from "lucide-react";
import React from "react";
import { AppActionButton, AppActionButtonProps } from "./AppActionButton";
import { cn } from "@/lib/utils";
import { DeleteItemDialog } from "./DeleteItemDialog";

interface DeleteButtonProps extends Omit<AppActionButtonProps, "onClick"> {
  onConfirm: () => Promise<void>;
  dialogTitle?: string;
  dialogDescription?: string;
}

export const DeleteButton: React.FC<DeleteButtonProps> = ({
  className,
  onConfirm,
  dialogTitle = "Usuń element",
  dialogDescription = "Czy na pewno chcesz usunąć ten element?",
  ...props
}) => {
  return (
    <DeleteItemDialog
      title={dialogTitle}
      description={dialogDescription}
      onConfirm={onConfirm}
      trigger={
        <AppActionButton
          variant="outline"
          className={cn(
            "h-8 w-8 p-0 text-slate-400 hover:text-red-400 border-slate-800 bg-slate-900/50",
            className
          )}
          title="Usuń"
          {...props}
        >
          <Trash2 size={14} />
        </AppActionButton>
      }
    />
  );
};