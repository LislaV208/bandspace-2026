'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, Plus } from 'lucide-react';
import { useBand } from '@/context/BandContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const WorkspaceSwitcher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentBand, memberships, setCurrentBandById } = useBand();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Placeholder trigger content to reuse in both states
  const TriggerContent = () => (
    <>
      <div className="flex flex-col items-start min-w-0">
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Zespół</span>
        <span className="text-sm font-semibold text-white truncate max-w-[140px] leading-tight">
          {currentBand?.name || 'Wybierz zespół'}
        </span>
      </div>
      <ChevronDown size={14} className="text-slate-600 group-hover:text-slate-400 transition-transform group-data-[state=open]:rotate-180" />
    </>
  );

  if (!isMounted) {
    return (
      <button 
        className="w-full flex items-center justify-between p-2 rounded-lg border border-transparent"
      >
        <TriggerContent />
      </button>
    );
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <button 
          className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-slate-800 group cursor-pointer outline-none data-[state=open]:bg-white/5"
        >
          <TriggerContent />
        </button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent className="w-56 bg-[#1E293B] border-slate-700 text-white" align="start">
        <DropdownMenuLabel className="text-xs text-slate-400 font-normal uppercase tracking-wider">Moje zespoły</DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-slate-700" />
        
        {memberships
          .filter(m => m.band.id !== currentBand?.id)
          .map((m) => (
          <DropdownMenuItem 
            key={m.id}
            onClick={() => {
              setCurrentBandById(m.band.id);
              setIsOpen(false);
            }}
            className="cursor-pointer focus:bg-white/10 focus:text-white text-slate-300"
          >
            <span className="truncate">{m.band.name}</span>
          </DropdownMenuItem>
        ))}

        {memberships.filter(m => m.band.id !== currentBand?.id).length > 0 && (
          <DropdownMenuSeparator className="bg-slate-700" />
        )}

                        <DropdownMenuItem asChild className="cursor-pointer focus:bg-white/10 focus:text-white">

                          <Link href="/welcome" className="flex items-center gap-2 w-full px-2 py-1.5 text-sm">

                            <Plus size={14} className="text-brand-400" />

                            <span className="text-slate-200">Dodaj nowy zespół</span>

                          </Link>

                        </DropdownMenuItem>

        
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
