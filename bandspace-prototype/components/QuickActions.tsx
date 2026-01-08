import React from 'react';
import { Plus, Calendar, Music, Zap } from 'lucide-react';

interface QuickActionsProps {
  onNewEvent: () => void;
  onNewSong: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onNewEvent, onNewSong }) => {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 h-full flex flex-col">
      {/* Unified Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-700/50 flex items-center justify-center">
                <Zap size={16} className="text-slate-300" fill="currentColor" />
            </div>
            <h3 className="text-base font-semibold text-white">Skróty</h3>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col gap-3">
         <button 
            onClick={onNewEvent}
            className="flex-1 flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800 hover:border-cyan-500/30 group transition-all"
         >
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors shrink-0">
                <Calendar size={16} />
            </div>
            <div className="text-left min-w-0">
                <div className="text-sm font-bold text-slate-200 group-hover:text-white truncate">Nowe Wydarzenie</div>
                <div className="text-[10px] text-slate-500 truncate">Dodaj do kalendarza</div>
            </div>
            <Plus size={16} className="ml-auto text-slate-600 group-hover:text-cyan-400 shrink-0" />
         </button>

         <button 
            onClick={onNewSong}
            className="flex-1 flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800 hover:border-indigo-500/30 group transition-all"
         >
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors shrink-0">
                <Music size={16} />
            </div>
            <div className="text-left min-w-0">
                <div className="text-sm font-bold text-slate-200 group-hover:text-white truncate">Dodaj Utwór</div>
                <div className="text-[10px] text-slate-500 truncate">Wrzuć demo/mix</div>
            </div>
            <Plus size={16} className="ml-auto text-slate-600 group-hover:text-indigo-400 shrink-0" />
         </button>
      </div>
    </div>
  );
};