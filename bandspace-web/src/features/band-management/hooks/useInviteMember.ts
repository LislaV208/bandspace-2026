import { useState } from 'react';
import { getErrorMessage } from '@/lib/errors';
import { createInvitation } from '../api/invitations';

interface UseInviteMemberResult {
  isLoading: boolean;
  invitationUrl: string | null;
  daysRemaining: number | null;
  usedCount: number | null;
  error: string | null;
  generateLink: (bandId: string) => Promise<void>;
  copyLink: () => Promise<boolean>;
  isCopied: boolean;
  reset: () => void;
}

export const useInviteMember = (): UseInviteMemberResult => {
  const [isLoading, setIsLoading] = useState(false);
  const [invitationUrl, setInvitationUrl] = useState<string | null>(null);
  const [daysRemaining, setDaysRemaining] = useState<number | null>(null);
  const [usedCount, setUsedCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const generateLink = async (bandId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const invitation = await createInvitation(bandId);
      
      // Construct full URL
      const origin = window.location.origin;
      const url = `${origin}/invite/${invitation.token}`;
      
      setInvitationUrl(url);
      setDaysRemaining(invitation.daysRemaining);
      setUsedCount(invitation.usedCount);
    } catch (err: unknown) {
      console.error('Failed to generate invitation:', err);
      setError(getErrorMessage(err) || 'Nie udało się wygenerować linku zaproszeniowego.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyLink = async () => {
    if (!invitationUrl) return false;

    try {
      await navigator.clipboard.writeText(invitationUrl);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset "Copied" state after 2s
      return true;
    } catch (err) {
      console.error('Failed to copy:', err);
      return false;
    }
  };

  const reset = () => {
    setInvitationUrl(null);
    setDaysRemaining(null);
    setUsedCount(null);
    setError(null);
    setIsCopied(false);
  };

  return {
    isLoading,
    invitationUrl,
    daysRemaining,
    usedCount,
    error,
    generateLink,
    copyLink,
    isCopied,
    reset,
  };
};
