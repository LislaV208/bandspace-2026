import React from 'react';
import { Clock, MapPin, CalendarDays, Mic2 } from 'lucide-react';
import { EventDetails } from '../types';

interface EventCardProps {
  event: EventDetails;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <div className="relative w-full h-full min-h-[20rem] rounded-2xl overflow-hidden group shadow-xl border border-white/5 flex flex-col justify-end bg-[#0f172a]">
      
      {/* Abstract Background Design */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-[#1e1b4b] to-[#0f172a]"></div>
      
      {/* Decorative Circles/Glows */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>
      
      {/* Pattern Overlay (Dots) */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

      <div className="absolute top-6 right-6 z-10">
         {/* Status Badge */}
         <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md shadow-sm">
            <span className="text-xs font-bold text-emerald-400 tracking-wide uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
              {event.status === 'confirmed' ? 'Potwierdzony' : event.status}
            </span>
          </div>
      </div>

      <div className="relative p-8 z-10 w-full">
        {/* Super Headline */}
        <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded bg-white/10 text-cyan-300">
                <Mic2 size={14} />
            </div>
            <span className="text-cyan-300 font-bold uppercase tracking-widest text-xs">Najbliższy Koncert</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight max-w-2xl drop-shadow-lg">
          {event.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-300">
                    <CalendarDays size={20} />
                </div>
                <div>
                    <div className="text-white font-semibold text-base">{event.date}</div>
                    <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Kiedy</div>
                </div>
            </div>

             <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="bg-violet-500/20 p-2 rounded-lg text-violet-300">
                    <Clock size={20} />
                </div>
                <div>
                    <div className="text-white font-semibold text-base">{event.time}</div>
                    <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Start</div>
                </div>
            </div>

            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="bg-pink-500/20 p-2 rounded-lg text-pink-300">
                    <MapPin size={20} />
                </div>
                <div className="min-w-0">
                    <div className="text-white font-semibold text-base truncate">{event.venue}</div>
                    <div className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Gdzie</div>
                </div>
            </div>
        </div>
        
        <div className="flex items-center gap-3">
             <button className="px-6 py-3 rounded-xl bg-white text-slate-950 font-bold text-sm hover:bg-cyan-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                Zobacz szczegóły
             </button>
        </div>

      </div>
    </div>
  );
};