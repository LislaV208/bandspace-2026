"use client";

import { AppBadge, BadgeVariant } from "@/components/AppBadge";
import { cn } from "@/lib/utils";
import { Clock, Hash, Pause, Play } from "lucide-react";
import Link from "next/link";
import React, { useEffect } from "react";
import { useMusicPlayerStore } from "../stores/music-player.store";
import { Song, SongStatus } from "../types";

interface SongListProps {
  songs: Song[];
}

const statusConfig: Record<SongStatus, { label: string; variant: BadgeVariant }> = {
  READY: { label: "Gotowy", variant: "success" },
  IN_PROGRESS: { label: "W trakcie", variant: "warning" },
  SKETCH: { label: "Szkic", variant: "neutral" },
};

const DEFAULT_STATUS: { label: string; variant: BadgeVariant } = {
  label: "Nieznany",
  variant: "neutral",
};

export const SongList: React.FC<SongListProps> = ({ songs }) => {
  const { init, playTrack, currentTrack, isPlaying } = useMusicPlayerStore();

  useEffect(() => {
    init();
  }, [init]);

  if (songs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-slate-900/50 rounded-xl border border-dashed border-slate-800">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <Hash size={32} className="text-slate-500" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Brak utworów</h3>
        <p className="text-slate-400">
          Dodaj swój pierwszy utwór, aby rozpocząć.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-slate-900 border-b border-slate-800 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <th className="px-6 py-4 w-16 text-center"></th>
            <th className="px-6 py-4">Tytuł</th>
            <th className="px-6 py-4 hidden md:table-cell w-32">Status</th>
            <th className="px-6 py-4 hidden lg:table-cell w-48">
              Ostatnia zmiana
            </th>
            <th className="px-6 py-4 hidden md:table-cell w-40">Informacje</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {songs.map((song) => {
            const config = statusConfig[song.status] || DEFAULT_STATUS;
            const lastUpdate = new Date(song.updatedAt).toLocaleDateString(
              "pl-PL",
              {
                day: "numeric",
                month: "short",
                year: "numeric",
              }
            );

            const isCurrent = currentTrack?.song.id === song.id;
            const isPlayingThis = isCurrent && isPlaying;
            const hasVersion = !!song.latestVersion;

            return (
              <tr
                key={song.id}
                className={cn(
                  "group hover:bg-slate-800/30 transition-colors relative",
                  isCurrent && "bg-slate-800/20"
                )}
              >
                <td className="px-6 py-4">
                  <button
                    disabled={!hasVersion}
                    onClick={(e) => {
                      e.stopPropagation(); // Zapobiega nawigacji Linka
                      if (song.latestVersion)
                        playTrack(song, song.latestVersion);
                    }}
                    className={cn(
                      "w-10 h-10 rounded-full border flex items-center justify-center transition-all shadow-lg relative z-10",
                      !hasVersion
                        ? "bg-slate-900 border-slate-800 text-slate-700 cursor-not-allowed"
                        : isPlayingThis
                        ? "bg-brand-500 text-white border-brand-400"
                        : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-brand-500 hover:text-white hover:border-brand-400"
                    )}
                  >
                    {isPlayingThis ? (
                      <Pause size={16} fill="currentColor" />
                    ) : (
                      <Play size={16} fill="currentColor" className="ml-0.5" />
                    )}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/music/${song.id}`}
                    className="font-bold text-white group-hover:text-brand-400 transition-colors block after:absolute after:inset-0 after:z-0"
                  >
                    {song.title}
                  </Link>
                </td>
                <td className="px-6 py-4 hidden md:table-cell">
                  <AppBadge variant={config.variant}>
                    {config.label}
                  </AppBadge>
                </td>
                <td className="px-6 py-4 hidden lg:table-cell">
                  <div className="text-sm text-slate-400">{lastUpdate}</div>
                </td>
                <td className="px-6 py-4 hidden md:table-cell">
                  <div className="flex flex-col gap-1">
                    {song.bpm && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock size={12} className="text-slate-600" />
                        <span>{song.bpm} BPM</span>
                      </div>
                    )}
                    {song.key && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Hash size={12} className="text-slate-600" />
                        <span>{song.key}</span>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
