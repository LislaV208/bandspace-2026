"use client";

import { AppDialog } from "@/components/AppDialog";
import { AppFormButton } from "@/components/AppFormButton";
import { FormInput } from "@/components/FormInput";
import { cn } from "@/lib/utils";
import { FileAudio, UploadCloud, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Song, SongStatus, VersionType } from "../types";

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
    file?: File;
    versionType?: VersionType;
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

  // File Upload State
  const [file, setFile] = useState<File | null>(null);
  const [versionType, setVersionType] = useState<VersionType>("DEMO");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset form when dialog opens or initialData changes
  useEffect(() => {
    if (isOpen) {
      setSongTitle(initialData?.title || "");
      setStatus(initialData?.status || "IN_PROGRESS");
      setBpm(initialData?.bpm?.toString() || "");
      setKey(initialData?.key || "");
      setFile(null);
      setVersionType("DEMO");
      setIsSubmitting(false);
    }
  }, [isOpen, initialData]);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);

    // Smart Title: Jeśli tytuł jest pusty, użyj nazwy pliku
    if (!songTitle.trim()) {
      const fileNameWithoutExt = selectedFile.name
        .split(".")
        .slice(0, -1)
        .join(".");
      // Zamień podkreślenia i myślniki na spacje dla czytelności
      const humanReadableTitle = fileNameWithoutExt.replace(/[_-]/g, " ");
      setSongTitle(humanReadableTitle);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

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
        file: file || undefined,
        versionType: versionType,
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
      contentClassName="sm:max-w-[600px]"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* --- DROPZONE --- */}
        {!initialData && (
          <div
            className={cn(
              "border-2 border-dashed rounded-xl p-6 transition-all cursor-pointer relative group",
              isDragging
                ? "border-brand-500 bg-brand-500/10"
                : "border-slate-800 hover:border-slate-700 bg-slate-900/50",
              file
                ? "border-solid border-brand-500/50 bg-brand-500/5 text-left"
                : "text-center"
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !file && fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="audio/*"
              onChange={(e) =>
                e.target.files?.[0] && handleFileSelect(e.target.files[0])
              }
            />

            {file ? (
              <div className="grid grid-cols-[auto_1fr_auto] gap-4 w-full items-center">
                <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400">
                  <FileAudio size={24} />
                </div>
                <div className="min-w-0 text-left">
                  <p
                    className="text-sm font-medium text-white truncate"
                    title={file.name}
                  >
                    {file.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <div className="space-y-2 pointer-events-none">
                <div className="mx-auto w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-brand-400 transition-colors">
                  <UploadCloud size={24} />
                </div>
                <div className="text-sm text-slate-300">
                  <span className="font-medium text-brand-400">Kliknij</span>{" "}
                  lub upuść plik audio
                </div>
                <p className="text-xs text-slate-500">
                  MP3, WAV, M4A (max 20MB)
                </p>
              </div>
            )}
          </div>
        )}

        <FormInput
          label="Tytuł utworu"
          placeholder="Wpisz tytuł utworu..."
          value={songTitle}
          onChange={(e) => setSongTitle(e.target.value)}
          autoFocus={!file} // Focus na tytule tylko jak nie ma pliku
          required
        />

        {/* --- OPCJE WERSJI (Tylko gdy plik jest wybrany) --- */}
        {file && (
          <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
            <label className="text-slate-300 font-medium text-sm">
              Rodzaj wersji
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(["DEMO", "REHEARSAL", "MIX", "MASTER"] as const).map((vt) => (
                <button
                  key={vt}
                  type="button"
                  onClick={() => setVersionType(vt)}
                  className={cn(
                    "py-2 rounded-lg border text-[10px] font-bold uppercase transition-all",
                    versionType === vt
                      ? "bg-indigo-500/20 border-indigo-500 text-indigo-300"
                      : "bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800"
                  )}
                >
                  {vt === "DEMO"
                    ? "Demo"
                    : vt === "REHEARSAL"
                    ? "Próba"
                    : vt === "MIX"
                    ? "Mix"
                    : "Master"}
                </button>
              ))}
            </div>
          </div>
        )}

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
                className={cn(
                  "py-2 rounded-lg border text-xs font-bold uppercase transition-all",
                  status === s
                    ? "bg-brand-500/20 border-brand-500 text-brand-400"
                    : "bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800"
                )}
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
          {file ? "Zapisz i prześlij" : submitLabel}
        </AppFormButton>
      </form>
    </AppDialog>
  );
};
