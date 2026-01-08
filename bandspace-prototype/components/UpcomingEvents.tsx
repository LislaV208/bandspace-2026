import React from 'react';
import { UpcomingEvent } from '../types';
import { Calendar, ArrowRight } from 'lucide-react';

interface UpcomingEventsProps {
  events: UpcomingEvent[];
}

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({ events }) => {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 h-full flex flex-col">
      {/* Unified Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center">
                <Calendar size={16} className="text-cyan-400" />
            </div>
            <h3 className="text-base font-semibold text-white">Nadchodzące</h3>
        </div>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 font-medium transition-colors flex items-center gap-1">
            Więcej <ArrowRight size={12} />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar pr-1">
        {events.map((evt) => (
          <div key={evt.id} className="group cursor-pointer p-2 rounded-xl hover:bg-slate-800/40 transition-colors border border-transparent hover:border-slate-800/50">
            <div className="flex gap-3 items-center">
              <div className="flex flex-col items-center justify-center w-10 h-10 bg-slate-800 rounded-lg border border-slate-700 shrink-0 group-hover:border-cyan-500/30 transition-colors">
                <span className="text-[10px] font-bold text-slate-500 uppercase leading-none mb-0.5">{evt.day}</span>
                <span className="text-sm font-bold text-white leading-none">{evt.date.split('.')[0]}</span>
              </div>
              <div className="min-w-0">
                <h4 className="text-slate-200 font-bold text-sm truncate group-hover:text-cyan-400 transition-colors">{evt.title}</h4>
                <p className="text-slate-500 text-xs truncate">{evt.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};