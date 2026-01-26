"use client";

import { AppPage } from "@/components/layout/AppPage";
import { useBand } from "@/features/bands/band-session.store";
import { Users } from "lucide-react";
import { InviteMemberModal } from "./components/InviteMemberModal";
import { MembersList } from "./components/MembersList";
import { useBandDetails } from "./hooks/useBandDetails";

export function BandManagement() {
  const { currentBand, currentMember } = useBand();
  const { details, isLoading, error } = useBandDetails(currentBand?.id);

  const isAdmin = currentMember?.role === "ADMIN";

  return (
    <AppPage
      title="Zespół"
      icon={<Users />}
      isLoading={isLoading}
      error={error}
      actions={isAdmin ? <InviteMemberModal /> : undefined}
    >
      <MembersList members={details?.members || []} />
    </AppPage>
  );
}
