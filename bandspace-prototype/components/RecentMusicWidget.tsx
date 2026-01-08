import React from 'react';
import { Play, Music, ArrowRight } from 'lucide-react';
import { Song } from '../types';

interface RecentMusicWidgetProps {
  songs: Song[];
  onNavigate: () => void;
}

export const RecentMusicWidget: React.FC<RecentMusicWidgetProps> = ({ songs, onNavigate }) => {
  // Take top 3 songs
  const recentTracks = songs.slice(0, 3);

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 h-full flex flex-col">
      {/* Unified Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center">
                <Music size={16} className="text-indigo-400" />
            </div>
            <h3 className="text-base font-semibold text-white">Muzyka</h3>
        </div>
        <button onClick={onNavigate} className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors flex items-center gap-1">
            Więcej <ArrowRight size={12} />
        </button>
      </div>
      
      <div className="flex-1 space-y-2">
        {recentTracks.length > 0 ? (
           recentTracks.map((song) => (
            <div 
              key={song.id} 
              onClick={onNavigate}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/50 cursor-pointer group transition-colors border border-transparent hover:border-slate-800/50"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 group-hover:border-indigo-500/50 group-hover:bg-indigo-500/10 transition-all">
                  <Play size={14} className="text-slate-400 group-hover:text-indigo-400 ml-0.5" fill="currentColor" />
              </div>
              <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-200 truncate group-hover:text-white">{song.title}</div>
                  <div className="text-xs text-slate-500 truncate">{song.lastModified} ({song.modifiedBy})</div>
              </div>
            </div>
          ))
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 text-xs italic">
            Brak utworów. Dodaj coś!
          </div>
        )}
      </div>
    </div>
  );
};