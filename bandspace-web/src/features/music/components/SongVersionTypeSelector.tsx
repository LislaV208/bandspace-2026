import { cn } from "@/lib/utils";
import React from "react";
import { VersionType } from "../types";

interface SongVersionTypeSelectorProps {
  value: VersionType;
  onChange: (value: VersionType) => void;
}

export const SongVersionTypeSelector: React.FC<SongVersionTypeSelectorProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
      <label className="text-slate-300 font-medium text-sm">
        Rodzaj wersji
      </label>
      <div className="grid grid-cols-4 gap-2">
        {(["DEMO", "REHEARSAL", "MIX", "MASTER"] as const).map((vt) => (
          <button
            key={vt}
            type="button"
            onClick={() => onChange(vt)}
            className={cn(
              "py-2 rounded-lg border text-[10px] font-bold uppercase transition-all",
              value === vt
                ? "bg-brand-500/20 border-brand-500 text-brand-400"
                : "bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800"
            )}
          >
            {vt === "DEMO"
              ? "Demo"
              : vt === "REHEARSAL"
              ? "Próba"
              : vt === "MIX"
              ? "Mix"
              : "Master"}
          </button>
        ))}
      </div>
    </div>
  );
};
