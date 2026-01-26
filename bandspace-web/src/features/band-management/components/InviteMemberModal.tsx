import { AppActionButton } from "@/components/AppActionButton";
import { AppDialog } from "@/components/AppDialog";
import { AppErrorMessage } from "@/components/AppErrorMessage";
import { AppLoader } from "@/components/AppLoader";
import { useBand } from "@/features/bands/band-session.store";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import React from "react";
import { useInviteMember } from "../hooks/useInviteMember";
import { LinkDisplay } from "./InviteMember/LinkDisplay";

export const InviteMemberModal: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { currentBand } = useBand();
  const {
    generateLink,
    invitationUrl,
    daysRemaining,
    usedCount,
    isLoading,
    error,
    copyLink,
    isCopied,
    reset,
  } = useInviteMember();

  // Reset state and Generate on open
  React.useEffect(() => {
    if (isOpen && currentBand?.id) {
      reset();
      generateLink(currentBand.id);
    }
  }, [isOpen, currentBand?.id, generateLink, reset]);

  // Determine what to show in LinkDisplay
  // If loading, show a mock URL to reserve space.
  const displayUrl =
    invitationUrl || "https://bandspace.app/invite/generating-link...";
  const isContentReady = !!invitationUrl && !isLoading;

  return (
    <AppDialog
      open={isOpen}
      onOpenChange={setIsOpen}
      title="Wyślij zaproszenie"
      description="Udostępnij poniższy link, aby zaprosić nową osobę do zespołu."
      contentClassName="sm:max-w-[550px]"
      trigger={
        <AppActionButton>
          <Plus className="mr-2 h-4 w-4" /> Zaproś
        </AppActionButton>
      }
    >
      <div className="py-2 relative">
        <AppErrorMessage message={error} />

        {!error && (
          <>
            {/* The Content (Invisible Mock while loading, Visible when ready) */}
            <div
              className={cn(
                "transition-opacity duration-300",
                isContentReady
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none select-none"
              )}
            >
              <LinkDisplay
                invitationUrl={displayUrl}
                isCopied={isCopied}
                onCopy={copyLink}
                daysRemaining={daysRemaining || 7}
                usedCount={usedCount || 0}
              />
            </div>

            {/* The Loader (Absolute overlay) */}
            {!isContentReady && (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3 z-10">
                <AppLoader />
              </div>
            )}
          </>
        )}
      </div>
    </AppDialog>
  );
};
