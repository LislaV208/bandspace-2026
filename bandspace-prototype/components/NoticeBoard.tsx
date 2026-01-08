import React from 'react';
import { Pin, ArrowRight } from 'lucide-react';

export const NoticeBoard: React.FC = () => {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 h-full relative overflow-hidden group shadow-sm flex flex-col">
      {/* Decorative gradient blob */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Unified Header */}
      <div className="flex items-center justify-between mb-4 z-10">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                <Pin size={16} className="text-amber-400" />
            </div>
            <h3 className="text-base font-semibold text-white">Tablica</h3>
        </div>
        {/* Placeholder action for consistency */}
        <button className="text-xs text-amber-500/50 hover:text-amber-400 font-medium transition-colors cursor-default">
            Dzisiaj
        </button>
      </div>
      
      <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 relative flex-1 z-10 hover:bg-slate-800/40 transition-colors flex flex-col justify-center">
         <p className="text-slate-300 text-sm leading-relaxed italic">
           "Pamiętajcie o wysłaniu danych do hotelu do piątku! Zenek, podeślij też setlistę na drugą część."
         </p>
         <div className="mt-3 flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold">A</div>
            <span className="text-xs text-slate-500 font-medium">Andrzej Mucha, 2h temu</span>
         </div>
      </div>
    </div>
  );
};