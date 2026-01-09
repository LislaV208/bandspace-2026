"use client";

import {
  Music as MusicIcon,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import React from "react";
import { useMusicPlayer } from "../context/MusicPlayerContext";

export const MusicPlayer: React.FC = () => {
  const { currentTrack, isPlaying, togglePlay } = useMusicPlayer();

  // MOCK DATA FOR UI DEVELOPMENT (Step 0)
  const displayTrack = currentTrack || {
    song: { title: "Wybierz utwór" },
    version: { name: "Odtwarzacz gotowy" },
  };

  return (
    <div className="fixed bottom-0 left-0 lg:left-64 right-0 h-20 bg-slate-950 border-t border-slate-800 flex items-center px-6 z-50 shadow-2xl">
      {/* 1. Track Info */}
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
          <MusicIcon className="text-slate-500" size={24} />
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-white font-bold truncate">
            {displayTrack.song.title}
          </span>
          <span className="text-xs text-slate-400 truncate">
            {displayTrack.version.name}
          </span>
        </div>
      </div>

      {/* 2. Controls */}
      <div className="flex flex-col items-center justify-center w-1/3 gap-1">
        <div className="flex items-center gap-6">
          <button
            className="text-slate-400 hover:text-white transition-colors"
            disabled={!currentTrack}
          >
            <SkipBack size={20} />
          </button>

          <button
            onClick={togglePlay}
            disabled={!currentTrack}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
          >
            {isPlaying ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" className="ml-0.3" />
            )}
          </button>

          <button
            className="text-slate-400 hover:text-white transition-colors"
            disabled={!currentTrack}
          >
            <SkipForward size={20} />
          </button>
        </div>
        {/* Progress Bar (Visual Only for MVP) */}
        <div className="w-full max-w-[300px] h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
          <div className="h-full bg-brand-500 w-1/3 animate-pulse"></div>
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
