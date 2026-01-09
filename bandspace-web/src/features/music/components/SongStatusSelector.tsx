import { cn } from "@/lib/utils";
import React from "react";
import { SongStatus } from "../types";

interface SongStatusSelectorProps {
  value: SongStatus;
  onChange: (value: SongStatus) => void;
}

export const SongStatusSelector: React.FC<SongStatusSelectorProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="space-y-2">
      <label className="text-slate-300 font-medium text-sm">Status</label>
      <div className="grid grid-cols-3 gap-2">
        {(["SKETCH", "IN_PROGRESS", "READY"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onChange(s)}
            className={cn(
              "py-2 rounded-lg border text-xs font-bold uppercase transition-all",
              value === s
                ? "bg-brand-500/20 border-brand-500 text-brand-400"
                : "bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800"
            )}
          >
            {s === "SKETCH"
              ? "Szkic"
              : s === "IN_PROGRESS"
              ? "W trakcie"
              : "Gotowy"}
          </button>
        ))}
      </div>
    </div>
  );
};
