"use client";

import { AppActionButton } from "@/components/AppActionButton";
import { AppDialog } from "@/components/AppDialog";
import { AppErrorMessage } from "@/components/AppErrorMessage";
import { AppFormButton } from "@/components/AppFormButton";
import { FormInput } from "@/components/FormInput";
import { useBand } from "@/features/bands/band-session.store";
import { useFileDragDrop } from "@/hooks/useFileDragDrop";
import { Plus } from "lucide-react";
import React, { useState } from "react";
import { useSongsContext } from "../context/SongsContext";
import { VersionType } from "../types";
import { SongDropzone } from "./SongDropzone";
import { SongVersionTypeSelector } from "./SongVersionTypeSelector";

interface AddVersionDialogProps {
  songId: string;
  onVersionAdded?: () => void;
}

export const AddVersionDialog: React.FC<AddVersionDialogProps> = ({
  songId,
  onVersionAdded,
}) => {
  const { currentBand } = useBand();
  const { uploadSongVersion, uploadState, refreshSongs } = useSongsContext();
  const [open, setOpen] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState<VersionType>("DEMO");
  const [changelog, setChangelog] = useState("");

  const resetForm = () => {
    setFile(null);
    setType("DEMO");
    setChangelog("");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) resetForm();
    setOpen(nextOpen);
  };

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
  };

  const { isDragging, dragProps } = useFileDragDrop({
    onFileSelect: handleFileSelect,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !currentBand) return;

    try {
      await uploadSongVersion(currentBand.id, songId, file, {
        name: file.name,
        type,
        changelog: changelog || undefined,
      });

      // Odśwież listę utworów, aby nowa wersja była widoczna
      await refreshSongs();

      if (onVersionAdded) onVersionAdded();
      setOpen(false);
    } catch (err) {
      console.error(err);
      // Błąd jest obsługiwany przez uploadState w kontekście,
      // ale możemy go też wyświetlić lokalnie, jeśli chcemy.
    }
  };

  return (
    <AppDialog
      title="Dodaj nową wersję"
      trigger={
        <AppActionButton
          variant="outline"
          className="text-xs h-8 gap-1.5 border-slate-700 bg-slate-800 hover:bg-slate-700 text-white"
        >
          <Plus size={14} />
          Dodaj nową
        </AppActionButton>
      }
      open={open}
      onOpenChange={handleOpenChange}
      contentClassName="sm:max-w-[500px]"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <AppErrorMessage message={uploadState.error} />

        <SongDropzone
          file={file}
          onFileSelect={handleFileSelect}
          onFileRemove={() => setFile(null)}
          isDragging={isDragging}
          {...dragProps}
        />

        <div className="space-y-4">
          <SongVersionTypeSelector value={type} onChange={setType} />

          <FormInput
            label="Opis zmian (opcjonalnie)"
            placeholder="np. głośniejszy wokal, nowa solówka"
            value={changelog}
            onChange={(e) => setChangelog(e.target.value)}
          />
        </div>

        <AppFormButton isLoading={uploadState.isUploading} disabled={!file}>
          {uploadState.isUploading
            ? `Przesyłanie... ${Math.round(uploadState.progress)}%`
            : "Dodaj wersję"}
        </AppFormButton>
      </form>
    </AppDialog>
  );
};
