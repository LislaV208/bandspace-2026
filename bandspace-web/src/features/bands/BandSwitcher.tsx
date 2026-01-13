import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { useUserProfileStore } from "../user-profile/stores/user-profile.store";
import { ChevronDown, Plus } from "lucide-react";

export const BandSwitcher: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const user = useUserProfileStore((state) => state.data);
    const memberships = user?.memberships;
    const currentBand = user?.memberships[0].band; // TODO: Change to current band


  return <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
  <DropdownMenuTrigger asChild>
    <button className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-slate-800 group outline-none data-[state=open]:bg-white/5">
    <div className="flex flex-col items-start min-w-0">
      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">
        Zespół
      </span>
      <span className="text-sm font-semibold text-white truncate max-w-[140px] leading-tight">
        {currentBand?.name || "Wybierz zespół"}
      </span>
    </div>
    <ChevronDown
      size={14}
      className="text-slate-600 group-hover:text-slate-400 transition-transform group-data-[state=open]:rotate-180"
    />
    </button>
  </DropdownMenuTrigger>

  <DropdownMenuContent
    className="w-56 bg-[#1E293B] border-slate-700 text-white"
    align="start"
  >
    <DropdownMenuLabel className="text-xs text-slate-400 font-normal uppercase tracking-wider">
      Moje zespoły
    </DropdownMenuLabel>
    <DropdownMenuSeparator className="bg-slate-700" />

    {(memberships ?? []).filter((m) => m.band.id !== currentBand?.id)
      .map((m) => (
        <DropdownMenuItem
          key={m.id}
          onClick={() => {
            setIsOpen(false);
          }}
          className="cursor-pointer focus:bg-white/10 focus:text-white text-slate-300"
        >
          <span className="truncate">{m.band.name}</span>
        </DropdownMenuItem>
      ))}

    {(memberships ?? []).filter((m) => m.band.id !== currentBand?.id).length >
      0 && <DropdownMenuSeparator className="bg-slate-700" />}

    <DropdownMenuItem
      asChild
      className="cursor-pointer focus:bg-white/10 focus:text-white"
    >
      <div
        className="flex items-center gap-2 w-full px-2 py-1.5 text-sm"
      >
        <Plus size={14} className="text-brand-400" />

        <span className="text-slate-200">Dodaj nowy zespół</span>
      </div>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>;
};