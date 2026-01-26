"use client";

import { AppLoadingContent } from "@/components/AppLoadingContent";
import { useBand } from "@/features/bands/band-session.store";
import { cn } from "@/lib/utils";
import { Clock, Play } from "lucide-react";
import React, { useEffect } from "react";
import { useMusicPlayerStore } from "../../stores/music-player.store";
import { useSongWorkspaceStore } from "../../stores/song-workspace.store";
import { Song } from "../../types";
import { AddVersionDialog } from "../AddVersionDialog";

interface SongVersionsProps {
  song: Song;
}

export const SongVersions: React.FC<SongVersionsProps> = ({ song }) => {
  const { currentBand } = useBand();
  const {
    versions,
    isLoadingVersions: isLoading,
    versionsError: error,
    loadVersions,
    refreshVersions,
  } = useSongWorkspaceStore();
  const { playTrack, currentTrack, isPlaying, init } = useMusicPlayerStore();

  useEffect(() => {
    init();
  }, [init]);

  useEffect(() => {
    if (!currentBand?.id) return;
    loadVersions(currentBand.id, song.id);
  }, [currentBand?.id, loadVersions, song.id]);

  return (
    <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-xl flex flex-col overflow-hidden h-full min-h-100">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
        <h2 className="font-bold text-white flex items-center gap-2 text-sm uppercase tracking-wider">
          Historia wersji
        </h2>
        <AddVersionDialog
          songId={song.id}
          onVersionAdded={() => {
            if (!currentBand?.id) return;
            refreshVersions(currentBand.id, song.id);
          }}
        />
      </div>

      <div className="flex-1 overflow-auto relative">
        <AppLoadingContent isLoading={isLoading} error={error}>
          <table className="w-full text-left border-collapse">
            <thead className="text-[10px] uppercase text-slate-500 font-bold bg-slate-950/30 sticky top-0 backdrop-blur-sm z-10">
              <tr>
                <th className="px-6 py-3 w-16"></th>
                <th className="px-6 py-3">Typ</th>
                <th className="px-6 py-3">Plik / Opis</th>
                <th className="px-6 py-3 text-right">Dodał</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {versions.map((ver) => {
                const isCurrent = currentTrack?.version.id === ver.id;
                const isPlayingThis = isCurrent && isPlaying;

                return (
                  <tr
                    key={ver.id}
                    className={cn(
                      "group hover:bg-slate-800/30 transition-colors",
                      isCurrent && "bg-slate-800/40"
                    )}
                  >
                    <td className="px-6 py-4">
                      <button
                        onClick={() => playTrack(song, ver)}
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                          isCurrent
                            ? "bg-brand-500 text-white shadow-brand"
                            : "bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-white"
                        )}
                      >
                        {isPlayingThis ? (
                          <div className="w-2 h-2 bg-white rounded-sm animate-pulse" />
                        ) : (
                          <Play
                            size={14}
                            fill="currentColor"
                            className="ml-0.5"
                          />
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-mono bg-slate-800 text-brand-400 px-2 py-1 rounded border border-slate-700">
                        {ver.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span
                          className={cn(
                            "font-medium text-sm",
                            isCurrent ? "text-brand-400" : "text-white"
                          )}
                        >
                          {ver.name}
                        </span>
                        {ver.changelog && (
                          <span className="text-xs text-slate-500 mt-0.5">
                            {ver.changelog}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col items-end">
                        <span className="text-sm text-white font-medium">
                          {ver.uploadedBy?.displayName || "Nieznany"}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock size={10} />
                          {new Date(ver.createdAt).toLocaleDateString("pl-PL", {
                            weekday: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {versions.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="p-12 text-center text-slate-500 text-sm"
                  >
                    Brak wersji. Dodaj pierwszą wersję, aby rozpocząć pracę nad
                    utworem.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </AppLoadingContent>
      </div>
    </div>
  );
};
