"use client";

import { AppDialog } from "@/components/AppDialog";
import { AppFormButton } from "@/components/AppFormButton";
import { FormInput } from "@/components/FormInput";
import React, { useEffect, useState } from "react";
import { Song, SongStatus } from "../types";

interface SongDialogProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  initialData?: Song;
  onSubmit: (data: {
    title: string;
    status: SongStatus;
    bpm?: number;
    key?: string;
  }) => Promise<void>;
  title?: string;
  description?: string;
  submitLabel?: string;
}

export const SongDialog: React.FC<SongDialogProps> = ({
  trigger,
  open,
  onOpenChange,
  initialData,
  onSubmit,
  title = "Nowy utwór",
  description = "Podaj dane nowego utworu, aby rozpocząć nad nim pracę.",
  submitLabel = "Stwórz utwór",
}) => {
  // Internal state for uncontrolled mode if onOpenChange is not provided
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined && onOpenChange !== undefined;
  const isOpen = isControlled ? open : internalOpen;
  const setIsOpen = isControlled ? onOpenChange : setInternalOpen;

  const [songTitle, setSongTitle] = useState(initialData?.title || "");
  const [status, setStatus] = useState<SongStatus>(
    initialData?.status || "IN_PROGRESS"
  );
  const [bpm, setBpm] = useState(initialData?.bpm?.toString() || "");
  const [key, setKey] = useState(initialData?.key || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form when dialog opens or initialData changes
  useEffect(() => {
    if (isOpen) {
      setSongTitle(initialData?.title || "");
      setStatus(initialData?.status || "IN_PROGRESS");
      setBpm(initialData?.bpm?.toString() || "");
      setKey(initialData?.key || "");
      setIsSubmitting(false);
    }
  }, [isOpen, initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!songTitle.trim()) return;

    try {
      setIsSubmitting(true);
      await onSubmit({
        title: songTitle,
        status,
        bpm: bpm ? parseInt(bpm) : undefined,
        key: key || undefined,
      });
      setIsOpen(false);
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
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
      <form onSubmit={handleSubmit} className="space-y-6">
        <FormInput
          label="Tytuł utworu"
          placeholder="Wpisz tytuł utworu..."
          value={songTitle}
          onChange={(e) => setSongTitle(e.target.value)}
          autoFocus
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <FormInput
            label="BPM"
            type="number"
            placeholder="np. 120"
            value={bpm}
            onChange={(e) => setBpm(e.target.value)}
          />
          <FormInput
            label="Tonacja"
            placeholder="np. C-moll"
            value={key}
            onChange={(e) => setKey(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-slate-300 font-medium text-sm">Status</label>
          <div className="grid grid-cols-3 gap-2">
            {(["SKETCH", "IN_PROGRESS", "READY"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`py-2 rounded-lg border text-xs font-bold uppercase transition-all
                  ${
                    status === s
                      ? "bg-brand-500/20 border-brand-500 text-brand-400"
                      : "bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800"
                  }
                `}
              >
                {s === "SKETCH"
                  ? "Szkic"
                  : s === "IN_PROGRESS"
                  ? "W trakcie"
                  : "Gotowy"}
              </button>
            ))}
          </div>
        </div>

        <AppFormButton isLoading={isSubmitting} disabled={!songTitle.trim()}>
          {submitLabel}
        </AppFormButton>
      </form>
    </AppDialog>
  );
};
