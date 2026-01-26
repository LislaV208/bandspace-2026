"use client";

import { AppActionButton } from "@/components/AppActionButton";
import { AppPage } from "@/components/layout/AppPage";
import { useBand } from "@/features/bands/band-session.store";
import { cn } from "@/lib/utils";
import { Music as MusicIcon, Plus } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { SongDialog } from "./components/SongDialog";
import { SongList } from "./components/SongList";
import { useMusicPlayerStore } from "./stores/music-player.store";
import { useSongsStore } from "./stores/songs.store";
import { CreateSongData, SongStatus } from "./types";

export const Music: React.FC = () => {
  const { currentBand } = useBand();
  const { data: songs, isLoading, error, loadSongs, createSong } = useSongsStore();
  const setPlaylist = useMusicPlayerStore((s) => s.setPlaylist);
  const [filter, setFilter] = useState<SongStatus | "ALL">("ALL");

  useEffect(() => {
    loadSongs(currentBand?.id);
  }, [currentBand?.id, loadSongs]);

  const filteredSongs = useMemo(
    () =>
      (songs || []).filter((song) =>
        filter === "ALL" ? true : song.status === filter
      ),
    [songs, filter]
  );

  useEffect(() => {
    setPlaylist(filteredSongs, "list");
  }, [filteredSongs, setPlaylist]);

  const handleCreateSong = async (data: CreateSongData) => {
    if (!currentBand?.id) return;
    await createSong(currentBand.id, data);
  };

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
      icon={<MusicIcon />}
      actions={actions}
      isLoading={isLoading}
      error={error}
    >
      <SongList songs={filteredSongs} />
    </AppPage>
  );
};
