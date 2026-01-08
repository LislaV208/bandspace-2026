import { AppActionButton } from "@/components/AppActionButton";
import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import React from "react";

interface LinkDisplayProps {
  invitationUrl: string;
  isCopied: boolean;
  onCopy: () => void;
  daysRemaining: number;
  usedCount: number;
}

const getJoinedText = (count: number): string => {
  if (count === 1) return `Dołączyła 1 osoba`;

  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;

  if (
    lastDigit >= 2 &&
    lastDigit <= 4 &&
    (lastTwoDigits < 10 || lastTwoDigits >= 20)
  ) {
    return `Dołączyły ${count} osoby`;
  }

  return `Dołączyło ${count} osób`;
};

export const LinkDisplay: React.FC<LinkDisplayProps> = ({
  invitationUrl,
  isCopied,
  onCopy,
  daysRemaining,
  usedCount,
}) => {
  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Twój link do zaproszenia
          </label>
          {usedCount > 0 && (
            <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest bg-brand-500/10 px-2 py-0.5 rounded">
              {getJoinedText(usedCount)}
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <input
            readOnly
            value={invitationUrl}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-sm text-slate-300 focus:outline-none focus:border-brand-500/50 transition-colors font-mono"
          />
          <AppActionButton
            onClick={onCopy}
            className={cn(
              "min-w-30 border border-slate-800 transition-all",
              isCopied
                ? "bg-green-500/10 border-green-500/50 text-green-400 hover:bg-green-500/20"
                : "bg-slate-800 hover:bg-slate-700 text-white"
            )}
          >
            {isCopied ? (
              <>
                <Check className="mr-2 h-4 w-4" /> Skopiowano
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" /> Kopiuj
              </>
            )}
          </AppActionButton>
        </div>
      </div>

      <div className="p-4 bg-brand-500/5 border border-brand-500/10 rounded-xl text-xs text-brand-400/80 leading-relaxed">
        Link jest ważny przez {daysRemaining} dni. Każdy kto go posiada może
        dołączyć do zespołu.
      </div>
    </div>
  );
};
