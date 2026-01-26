"use client";

import { AppCard } from "@/components/AppCard";
import { AppFormButton } from "@/components/AppFormButton";
import { AppLoadingContent } from "@/components/AppLoadingContent";
import { Logo } from "@/components/Logo";
import { MusicIcon } from "lucide-react";
import Image from "next/image";
import React from "react";
import { useInvitation } from "./hooks/useInvitation";

interface InvitationsProps {
  token: string;
}

export const Invitations: React.FC<InvitationsProps> = ({ token }) => {
  const {
    invitation,
    isLoading,
    isAlreadyMember,
    error,
    user,
    handleAccept,
  } = useInvitation(token);

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

  const displayName = user?.displayName || "Użytkownik";
  const email = user?.email || "";
  const avatarUrl = user?.photoURL;

  const getButtonText = () => {
    if (!user) return "Zaloguj się przez Google, aby dołączyć";
    if (isAlreadyMember) return "Kontynuuj";
    return "Zaakceptuj zaproszenie";
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="mb-12">
        <Logo size="2xl" />
      </div>

      <AppLoadingContent
        isLoading={isLoading}
        error={error}
        className="w-full max-w-md"
        minHeight="min-h-[300px]"
      >
        <AppCard className="w-full p-8 space-y-6 overflow-hidden shadow-xl shadow-black/20">
          <div className="space-y-4">
            <h1 className="text-2xl font-bold flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-500/10 rounded-full flex items-center justify-center text-brand-500 shrink-0">
                <MusicIcon size={20} />
              </div>
              Dołącz do {invitation?.bandName}
            </h1>

            <p className="text-muted-foreground text-sm leading-relaxed">
              {isAlreadyMember
                ? `Należysz już do tego zespołu. Możesz przejść bezpośrednio do aplikacji.`
                : "Zostałeś zaproszony do współpracy w zespole muzycznym. Po dołączeniu uzyskasz dostęp do wspólnych plików, kalendarza i repertuaru."}
            </p>
          </div>

          {user && (
            <div className="flex items-center gap-3 p-4 bg-[#0F172A]/50 border border-slate-800 rounded-xl">
              {avatarUrl ? (
                <div className="relative w-10 h-10 rounded-full border border-brand-500/20 overflow-hidden">
                  <Image
                    src={avatarUrl}
                    alt="Avatar"
                    fill
                    sizes="40px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-xs font-bold text-brand-400 shrink-0">
                  {getInitials(displayName)}
                </div>
              )}

              <div className="flex flex-col min-w-0 overflow-hidden text-left">
                <span className="text-sm font-bold text-white truncate leading-tight">
                  {displayName}
                </span>
                <span className="text-xs text-slate-500 truncate leading-tight mt-0.5">
                  {email}
                </span>
              </div>
            </div>
          )}

          <div className="pt-2">
            <AppFormButton
              onClick={handleAccept}
              isLoading={isLoading}
              className="h-12"
            >
              {getButtonText()}
            </AppFormButton>
          </div>

          {invitation?.expiresAt && (
            <p className="text-xs text-muted-foreground text-center">
              To zaproszenie wygasa{" "}
              {new Date(invitation.expiresAt).toLocaleDateString("pl-PL")}
            </p>
          )}
        </AppCard>
      </AppLoadingContent>
    </div>
  );
};
