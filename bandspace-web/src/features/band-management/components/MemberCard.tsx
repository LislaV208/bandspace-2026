import { AppAvatar } from "@/components/AppAvatar";
import React from "react";
import { BandMember, Role } from "../types";

interface MemberCardProps {
  member: BandMember;
}

export const MemberCard: React.FC<MemberCardProps> = ({ member }) => {
  // Helpers
  const initials = (member.user.displayName || member.user.email)
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const isAdmin = member.role === Role.ADMIN;
  const displayName = member.user.displayName || "Użytkownik";
  const email = member.user.email;

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 relative group hover:border-slate-700 transition-all shadow-sm hover:shadow-md">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="shrink-0">
          <AppAvatar
            src={member.user.photoURL}
            fallback={initials}
            className="w-12 h-12 rounded-full border-brand-500/20"
          />
        </div>

        {/* Info & Role Wrapper */}
        <div className="flex-1 min-w-0 flex items-center justify-between">
          <div className="flex flex-col min-w-0 overflow-hidden mr-3">
            <span
              className="text-sm font-bold text-white truncate"
              title={displayName}
            >
              {displayName}
            </span>
            <span className="text-xs text-slate-500 truncate" title={email}>
              {email}
            </span>
          </div>

          {isAdmin && (
            <div
              className="flex items-center gap-1.5 text-brand-400 shrink-0"
              title="Administrator"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Admin
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
