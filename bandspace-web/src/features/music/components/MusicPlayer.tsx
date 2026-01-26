"use client";

import {
  Music as MusicIcon,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import React, { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useMusicPlayerStore } from "../stores/music-player.store";

export const MusicPlayer: React.FC = () => {
  const {
    init,
    currentTrack,
    isPlaying,
    togglePlay,
    currentTime,
    duration,
    seek,
    next,
    prev,
    playlist,
    context,
  } = useMusicPlayerStore();
  const router = useRouter();

  useEffect(() => {
    init();
  }, [init]);

  // Local state for scrubbing (przewijanie)
  const [isDragging, setIsDragging] = React.useState(false);
  const [dragValue, setDragValue] = React.useState(0);

  const playable = useMemo(
    () => playlist.filter((song) => song.latestVersion),
    [playlist]
  );

  const currentIndex = useMemo(() => {
    if (!currentTrack) return -1;
    return playable.findIndex((song) => song.id === currentTrack.song.id);
  }, [currentTrack, playable]);

  if (!currentTrack) {
    return null;
  }

  const { song, version } = currentTrack;

  const hasNext =
    playable.length > 0 && (currentIndex === -1 || currentIndex < playable.length - 1);
  const hasPrev =
    playable.length > 0 && (currentIndex === -1 || currentIndex > 0);

  // Determine what time to show: real playback time or scrubbing time
  const displayTime = isDragging ? dragValue : currentTime;
  const progressPercent = duration ? (displayTime / duration) * 100 : 0;

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsDragging(true);
    setDragValue(Number(e.target.value));
  };

  const handleSeekEnd = () => {
    if (isDragging) {
      seek(dragValue);
      setIsDragging(false);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 lg:left-64 right-0 h-20 bg-slate-950 border-t border-slate-800 flex items-center px-6 z-50 shadow-2xl">
      {/* 1. Track Info */}
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 shrink-0">
          <MusicIcon className="text-slate-500" size={24} />
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-white font-bold truncate">{song.title}</span>
          <span className="text-xs text-slate-400 truncate">
            {version.name}
          </span>
        </div>
      </div>

      {/* 2. Controls */}
      <div className="flex flex-col items-center justify-center w-1/3 gap-1">
        <div className="flex items-center gap-6">
          <button
            onClick={() => {
              const song = prev();
              if (song && context === "detail") {
                router.push(`/music/${song.id}`);
              }
            }}
            disabled={!hasPrev}
            className="text-slate-400 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <SkipBack size={20} />
          </button>

          <button
            onClick={togglePlay}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" className="ml-0.5" />
            )}
          </button>

          <button
            onClick={() => {
              const song = next();
              if (song && context === "detail") {
                router.push(`/music/${song.id}`);
              }
            }}
            disabled={!hasNext}
            className="text-slate-400 hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <SkipForward size={20} />
          </button>
        </div>

        {/* Progress Bar & Time */}
        <div className="w-full max-w-[400px] flex items-center gap-3 text-xs text-slate-400 font-medium">
          <span className="w-10 text-right tabular-nums">
            {formatTime(displayTime)}
          </span>

          <div className="relative flex-1 h-5 flex items-center group">
            {/* Background Track */}
            <div className="absolute inset-x-0 h-1 bg-slate-800 rounded-full overflow-hidden">
              {/* Progress Fill */}
              <div
                className="h-full bg-brand-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Range Input (Invisible but interactive) */}
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={displayTime}
              onChange={handleSeekChange}
              onMouseUp={handleSeekEnd}
              onTouchEnd={handleSeekEnd}
              className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
            />

            {/* Thumb (Visible on hover/active) */}
            <div
              className="absolute h-3 w-3 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              style={{
                left: `${progressPercent}%`,
                transform: "translateX(-50%)",
              }}
            />
          </div>

          <span className="w-10 tabular-nums">{formatTime(duration)}</span>
        </div>
      </div>

      {/* 3. Volume / Extras */}
      <div className="flex items-center justify-end w-1/3 gap-4">
        <Volume2 size={20} className="text-slate-400" />
        <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-slate-500 w-2/3"></div>
        </div>
      </div>
    </div>
  );
};
