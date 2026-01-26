"use client";

import { AppActionButton } from "@/components/AppActionButton";
import { MessageSquare, Send } from "lucide-react";
import React from "react";

interface SongCommentsProps {
  songId: string;
}

export const SongComments: React.FC<SongCommentsProps> = ({ songId }) => {
  // W przyszłości tutaj dojdzie useSongComments hook

  return (
    <div
      data-song-id={songId}
      className="lg:col-span-1 bg-slate-900/50 border border-slate-800 rounded-xl flex flex-col overflow-hidden h-full min-h-[400px]"
    >
      <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center gap-2">
        <MessageSquare size={16} className="text-brand-500" />
        <h2 className="font-bold text-white text-sm uppercase tracking-wider">
          Komentarze
        </h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-slate-600 p-8 text-center">
        <div className="w-12 h-12 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
          <MessageSquare size={24} className="text-slate-700" />
        </div>
        <p className="italic text-sm">
          Brak komentarzy. Napisz coś do zespołu!
        </p>
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-900/30">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Napisz komentarz..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500 transition-colors placeholder:text-slate-600"
          />
          <AppActionButton className="p-2 h-9 w-9">
            <Send size={16} />
          </AppActionButton>
        </div>
      </div>
    </div>
  );
};
