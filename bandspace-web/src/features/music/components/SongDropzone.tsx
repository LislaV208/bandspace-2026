import { cn } from "@/lib/utils";
import { FileAudio, UploadCloud, X } from "lucide-react";
import React, { useRef } from "react";

interface SongDropzoneProps {
  file: File | null;
  onFileSelect: (file: File) => void;
  onFileRemove: () => void;
  isDragging: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
}

export const SongDropzone: React.FC<SongDropzoneProps> = ({
  file,
  onFileSelect,
  onFileRemove,
  isDragging,
  onDragOver,
  onDragLeave,
  onDrop,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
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
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={() => !file && fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="audio/*"
        onChange={(e) =>
          e.target.files?.[0] && onFileSelect(e.target.files[0])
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
              onFileRemove();
              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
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
            <span className="font-medium text-brand-400">Kliknij</span> lub
            upuść plik audio
          </div>
          <p className="text-xs text-slate-500">MP3, WAV, M4A (max 20MB)</p>
        </div>
      )}
    </div>
  );
};
