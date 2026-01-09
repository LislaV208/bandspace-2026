"use client";

import { AppActionButton } from "@/components/AppActionButton";
import { AppPage } from "@/components/layout/AppPage";
import { cn } from "@/lib/utils";
import { Music as MusicIcon, Plus } from "lucide-react";
import React, { useState } from "react";
import { SongDialog } from "./components/SongDialog";
import { SongList } from "./components/SongList";
import { useSongsContext } from "./context/SongsContext";
import { useSongUpload } from "./hooks/useSongUpload";
import { SongStatus, VersionType } from "./types";

export const Music: React.FC = () => {
  const { songs, isLoading, error, addSong, refreshSongs } = useSongsContext();
  const { uploadVersion } = useSongUpload();
  const [filter, setFilter] = useState<SongStatus | "ALL">("ALL");

  const handleCreateSong = async (data: {
    title: string;
    status: SongStatus;
    bpm?: number;
    key?: string;
    file?: File;
    versionType?: VersionType;
  }) => {
    try {
      // 1. Utwórz utwór (rekord w bazie)
      const newSong = await addSong({
        title: data.title,
        status: data.status,
        bpm: data.bpm,
        key: data.key,
      });

      // 2. Jeśli dodano plik, prześlij go i utwórz wersję
      if (data.file && newSong.id) {
        try {
          await uploadVersion(newSong.bandId, newSong.id, data.file, {
            name: data.file.name, // Domyślna nazwa wersji to nazwa pliku
            type: data.versionType || "DEMO",
            changelog: "Wersja początkowa (utworzona wraz z utworem)",
          });
          // 3. Odśwież listę, aby pobrać nowo utworzoną wersję
          await refreshSongs();
        } catch (uploadErr) {
          console.error(
            "Utwór utworzony, ale błąd uploadu wersji:",
            uploadErr
          );
          // Tutaj można dodać Toast z informacją o błędzie uploadu
        }
      }
    } catch (err) {
      console.error("Błąd tworzenia utworu:", err);
      throw err; // Rzuć dalej, aby formularz obsłużył błąd
    }
  };

  const filteredSongs = songs.filter((song) =>
    filter === "ALL" ? true : song.status === filter
  );

  const actions = (
    <div className="flex items-center gap-4">
      {/* Filters */}
      <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
        {(["ALL", "IN_PROGRESS", "READY", "SKETCH"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-3 py-1.5 rounded-md text-xs font-medium transition-all",
              filter === f
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            )}
          >
            {f === "ALL"
              ? "Wszystkie"
              : f === "IN_PROGRESS"
              ? "W trakcie"
              : f === "READY"
              ? "Gotowy"
              : "Szkic"}
          </button>
        ))}
      </div>

      <SongDialog
        trigger={
          <AppActionButton>
            <Plus size={18} />
            Nowy utwór
          </AppActionButton>
        }
        onSubmit={handleCreateSong}
      />
    </div>
  );

  return (
    <AppPage
      title="Muzyka"
      subtitle="Zarządzaj repertuarem i wersjami utworów."
      icon={<MusicIcon />}
      actions={actions}
      isLoading={isLoading}
      error={error}
    >
      <SongList songs={filteredSongs} />
    </AppPage>
  );
};
