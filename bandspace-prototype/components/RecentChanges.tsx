import React from 'react';
import { ActivityLog } from '../types';
import { Music2, PlayCircle } from 'lucide-react';

interface RecentChangesProps {
  logs: ActivityLog[];
}

export const RecentChanges: React.FC<RecentChangesProps> = ({ logs }) => {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center">
            <Music2 size={16} className="text-indigo-400" />
        </div>
        <h3 className="text-base font-semibold text-white">Utwory</h3>
      </div>
      
      <div className="flex-1 space-y-4">
        {logs.map((log) => (
          <div key={log.id} className="relative pl-4 border-l border-slate-800">
            <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-800 border-2 border-[#111827]"></div>
            <p className="text-slate-300 text-sm leading-snug">
              <span className="text-white font-medium block text-xs mb-0.5">{log.user}</span> 
              {log.action}
            </p>
            <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-slate-500">{log.time}</span>
                {log.type === 'music' && <PlayCircle size={10} className="text-indigo-400" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};