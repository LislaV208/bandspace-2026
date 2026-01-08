"use client";

import { AppActionButton } from "@/components/AppActionButton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useBand } from "@/context/BandContext";
import { FileAudio, Plus, UploadCloud } from "lucide-react";
import React, { useState } from "react";
import { useSongUpload } from "../hooks/useSongUpload";
import { VersionType } from "../types";

interface AddVersionDialogProps {
  songId: string;
  onVersionAdded: () => void;
}

const VERSION_TYPES: { value: VersionType; label: string }[] = [
  { value: "DEMO", label: "Demo (Szkic)" },
  { value: "REHEARSAL", label: "Nagranie z próby" },
  { value: "MIX", label: "Mix" },
  { value: "MASTER", label: "Master (Final)" },
];

export const AddVersionDialog: React.FC<AddVersionDialogProps> = ({
  songId,
  onVersionAdded,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentBand } = useBand();
  const { uploadVersion, isUploading, progress, uploadError } = useSongUpload();

  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState<VersionType>("DEMO");
  const [changelog, setChangelog] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !currentBand) return;

    try {
      await uploadVersion(currentBand.id, songId, file, {
        name: file.name, // Domyślnie nazwa pliku jako nazwa wersji
        type,
        changelog: changelog || undefined,
      });
      setIsOpen(false);
      onVersionAdded();

      // Reset form
      setFile(null);
      setChangelog("");
      setType("DEMO");
    } catch (err) {
      console.error(err);
      // Error is handled by hook state
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <AppActionButton
          variant="outline"
          className="text-xs h-8 gap-1.5 border-slate-700 bg-slate-800 hover:bg-slate-700 text-white"
        >
          <Plus size={14} />
          Dodaj nową
        </AppActionButton>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-slate-950 border-slate-800 text-white">
        <DialogHeader>
          <DialogTitle>Dodaj nową wersję</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* File Drop Area */}
          <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center bg-slate-900/50 hover:bg-slate-900 transition-colors group">
            <input
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isUploading}
            />
            {file ? (
              <div className="flex flex-col items-center text-brand-400">
                <FileAudio size={40} className="mb-2" />
                <span className="font-medium text-center break-all px-4">
                  {file.name}
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center text-slate-500 group-hover:text-slate-400">
                <UploadCloud size={40} className="mb-2" />
                <span className="font-medium">
                  Kliknij lub upuść plik tutaj
                </span>
                <span className="text-xs mt-1">MP3, WAV, M4A (max 50MB)</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">
                Typ wersji
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as VersionType)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-brand-500 outline-none"
              >
                {VERSION_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">
                Opis zmian (opcjonalnie)
              </label>
              <input
                type="text"
                value={changelog}
                onChange={(e) => setChangelog(e.target.value)}
                placeholder="np. głośniejszy wokal"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>

          {uploadError && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
              {uploadError}
            </div>
          )}

          {isUploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Przesyłanie...</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-500 transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <AppActionButton
              variant="ghost"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white"
              disabled={isUploading}
            >
              Anuluj
            </AppActionButton>
            <AppActionButton
              type="submit"
              isLoading={isUploading}
              disabled={!file}
              className="px-6"
            >
              Dodaj wersję
            </AppActionButton>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
