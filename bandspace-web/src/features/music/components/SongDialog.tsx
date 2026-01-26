"use client";

import { AppDialog } from "@/components/AppDialog";
import { AppErrorMessage } from "@/components/AppErrorMessage";
import { AppFormButton } from "@/components/AppFormButton";
import { FormInput } from "@/components/FormInput";
import { useFileDragDrop } from "@/hooks/useFileDragDrop";
import { formatFileNameToTitle } from "@/lib/files";
import React, { useMemo, useState } from "react";
import { Song, SongStatus, VersionType } from "../types";
import { SongDropzone } from "./SongDropzone";
import { SongStatusSelector } from "./SongStatusSelector";
import { SongVersionTypeSelector } from "./SongVersionTypeSelector";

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

  const initialFormState = useMemo(
    () => ({
      title: initialData?.title || "",
      status: initialData?.status || "IN_PROGRESS",
      bpm: initialData?.bpm?.toString() || "",
      key: initialData?.key || "",
    }),
    [initialData],
  );

  const [songTitle, setSongTitle] = useState(initialFormState.title);
  const [status, setStatus] = useState<SongStatus>(initialFormState.status);
  const [bpm, setBpm] = useState(initialFormState.bpm);
  const [key, setKey] = useState(initialFormState.key);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // File Upload State
  const [file, setFile] = useState<File | null>(null);
  const [versionType, setVersionType] = useState<VersionType>("DEMO");

  const resetForm = () => {
    setSongTitle(initialFormState.title);
    setStatus(initialFormState.status);
    setBpm(initialFormState.bpm);
    setKey(initialFormState.key);
    setFile(null);
    setVersionType("DEMO");
    setIsSubmitting(false);
    setErrorMessage(null);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) resetForm();
    setIsOpen(nextOpen);
  };

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);

    // Smart Title: Jeśli tytuł jest pusty, użyj nazwy pliku
    if (!songTitle.trim()) {
      setSongTitle(formatFileNameToTitle(selectedFile.name));
    }
  };

  const { isDragging, dragProps } = useFileDragDrop({
    onFileSelect: handleFileSelect,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!songTitle.trim()) return;

    try {
      setIsSubmitting(true);
      setErrorMessage(null);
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
      setErrorMessage("Wystąpił błąd podczas zapisywania utworu.");
      setIsSubmitting(false);
    }
  };

  return (
    <AppDialog
      title={title}
      description={description}
      trigger={trigger}
      open={isOpen}
      onOpenChange={handleOpenChange}
      contentClassName="sm:max-w-[600px]"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <AppErrorMessage message={errorMessage} />

        {/* --- DROPZONE --- */}
        {!initialData && (
          <SongDropzone
            file={file}
            onFileSelect={handleFileSelect}
            onFileRemove={() => {
              if (file && songTitle === formatFileNameToTitle(file.name)) {
                setSongTitle("");
              }
              setFile(null);
            }}
            isDragging={isDragging}
            {...dragProps}
          />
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
          <SongVersionTypeSelector
            value={versionType}
            onChange={setVersionType}
          />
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

        <SongStatusSelector value={status} onChange={setStatus} />

        <AppFormButton isLoading={isSubmitting} disabled={!songTitle.trim()}>
          {file ? "Zapisz i prześlij" : submitLabel}
        </AppFormButton>
      </form>
    </AppDialog>
  );
};
