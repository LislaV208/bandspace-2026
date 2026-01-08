import React from "react";
import { BandMember } from "../types";
import { MemberCard } from "./MemberCard";

interface MembersListProps {
  members: BandMember[];
}

export const MembersList: React.FC<MembersListProps> = ({ members }) => {
  if (members.length === 0) {
    return <div className="text-slate-400">Brak członków w zespole.</div>;
  }

  return (
    <div className="mb-8 last:mb-0">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
        <h2 className="text-lg font-bold text-white uppercase tracking-wider">
          Muzycy
        </h2>
        <div className="px-2.5 py-1 bg-slate-800 rounded-md text-xs font-bold text-slate-400 border border-slate-700">
          {members.length}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
};
