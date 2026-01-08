"use client";

import React from "react";
import { Clock, Hash } from "lucide-react";
import { Song } from "../../types";

interface SongHeaderMetaProps {
  song: Song;
}

export const SongHeaderMeta: React.FC<SongHeaderMetaProps> = ({ song }) => {
  if (!song.bpm && !song.key) return null;

  return (
    <div className="flex items-center gap-4 text-slate-400">
      {song.bpm && (
        <div className="flex items-center gap-1.5">
          <Clock size={14} className="text-slate-500" />
          <span>{song.bpm} BPM</span>
        </div>
      )}
      
      {song.bpm && song.key && <span className="w-1 h-1 rounded-full bg-slate-700" />}

      {song.key && (
        <div className="flex items-center gap-1.5">
          <Hash size={14} className="text-slate-500" />
          <span>{song.key}</span>
        </div>
      )}
    </div>
  );
};
