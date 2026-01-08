import React from 'react';
import { BandMember } from '../types';
import { AlertTriangle, Users } from 'lucide-react';

interface StatusPanelProps {
  members: BandMember[];
}

export const StatusPanel: React.FC<StatusPanelProps> = ({ members }) => {
  const missingMembers = members.filter(m => m.status === 'missing');
  const availableMembers = members.filter(m => m.status === 'available');

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 h-full flex flex-col relative overflow-hidden">
       {/* Background accent for urgency if needed */}
       {missingMembers.length > 0 && (
           <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500/5 blur-xl rounded-full -mr-8 -mt-8 pointer-events-none"></div>
       )}

      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center">
            <Users size={16} className="text-rose-400" />
        </div>
        <h3 className="text-base font-semibold text-white">Zespół</h3>
      </div>
      
      <div className="flex-1">
        {missingMembers.length > 0 ? (
            <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg">
                <div className="flex items-center gap-2 text-rose-400 mb-1">
                    <AlertTriangle size={14} />
                    <span className="text-xs font-bold uppercase">Braki kadrowe</span>
                </div>
                {missingMembers.map(m => (
                    <div key={m.id} className="text-sm font-medium text-slate-200">
                        {m.role || m.name}: <span className="text-rose-500">BRAK</span>
                    </div>
                ))}
            </div>
        ) : (
            <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-sm font-medium flex items-center justify-center h-20">
                Skład kompletny
            </div>
        )}

        <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
                <span>Dostępni:</span>
                <span className="text-white">{availableMembers.length} os.</span>
            </div>
            {/* Short list of key roles if needed, simplified for this view */}
        </div>
      </div>
    </div>
  );
};