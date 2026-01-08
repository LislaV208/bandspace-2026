import React from 'react';
import { Wallet, CheckCircle2 } from 'lucide-react';

export const FinanceSnapshot: React.FC = () => {
  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 h-full flex flex-col">
       <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
            <Wallet size={16} className="text-emerald-400" />
        </div>
        <h3 className="text-base font-semibold text-white">Finanse</h3>
      </div>

      <div className="flex-1 flex flex-col justify-center">
         <div className="text-xs text-slate-400 uppercase font-medium mb-1">Budżet trasy</div>
         <div className="flex items-center gap-2 text-emerald-400 text-2xl font-bold">
            <CheckCircle2 size={24} />
            <span>OK</span>
         </div>
         <p className="text-xs text-slate-500 mt-2">
            Wszystkie zaliczki opłacone.
         </p>
      </div>
      
      <div className="mt-4 pt-3 border-t border-slate-800/50">
         <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Do zapłaty:</span>
            <span className="text-white font-medium">Sala prób (200 PLN)</span>
         </div>
      </div>
    </div>
  );
};