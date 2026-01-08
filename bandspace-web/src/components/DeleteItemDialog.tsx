"use client";

import React, { useState } from "react";
import { AppDialog } from "./AppDialog";
import { AppFormButton } from "./AppFormButton";
import { Button } from "./ui/button";

interface DeleteItemDialogProps {
  trigger: React.ReactNode;
  title: string;
  description: string;
  onConfirm: () => Promise<void>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const DeleteItemDialog: React.FC<DeleteItemDialogProps> = ({
  trigger,
  title,
  description,
  onConfirm,
  open,
  onOpenChange,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined && onOpenChange !== undefined;
  const isOpen = isControlled ? open : internalOpen;
  const setIsOpen = isControlled ? onOpenChange : setInternalOpen;

  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    try {
      setIsLoading(true);
      await onConfirm();
    } catch (error) {
      console.error(error);
      setIsOpen(false);
      setIsLoading(false);
      // Opcjonalnie: obsługa błędu UI
    }
  };

  return (
    <AppDialog
      title={title}
      description={description}
      trigger={trigger}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm text-slate-300">
          Tej operacji nie można cofnąć. Czy na pewno chcesz kontynuować?
        </p>
        <div className="flex items-center justify-end gap-3 mt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setIsOpen(false)}
            disabled={isLoading}
            className="text-slate-400 hover:text-white hover:bg-slate-800"
          >
            Anuluj
          </Button>
          <AppFormButton
            onClick={handleConfirm}
            isLoading={isLoading}
            variant="destructive"
            className="w-auto px-6 h-10 bg-red-500 hover:bg-red-600 text-white border-none"
          >
            Usuń
          </AppFormButton>
        </div>
      </div>
    </AppDialog>
  );
};
