'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useBand } from '@/features/bands/band-session.store';
import { useAuthSessionStore } from '@/features/auth/stores/auth-session.store';
import { useUserProfileStore } from '@/features/user-profile/stores/user-profile.store';
import { getErrorMessage } from '@/lib/errors';
import * as invitationsApi from '../api/invitations-api';
import { InvitationResponse } from '../api/invitations-api';

export const useInvitation = (token: string) => {
  const router = useRouter();
  const user = useUserProfileStore((s) => s.data);
  const loadProfile = useUserProfileStore((s) => s.loadProfile);
  const { loginWithGoogle } = useAuthSessionStore();
  const { setCurrentBandById } = useBand();

  const [invitation, setInvitation] = useState<InvitationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Track if we are in the middle of an "Accept" API call to keep loader during redirect
  const isAcceptingRef = useRef(false);

  const isAlreadyMember = !!(
    user && 
    invitation && 
    user.memberships?.some(m => m.band.id === invitation.bandId)
  );

  const fetchInvitation = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await invitationsApi.getInvitation(token);
      setInvitation(data);
    } catch (err: unknown) {
      setError(getErrorMessage(err) || 'Nie udało się pobrać danych zaproszenia.');
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchInvitation();
    }
  }, [token, fetchInvitation]);

  // If user becomes available (login success) and we're not currently 
  // in the middle of accepting, hide the loader to show the "Accept" card.
  useEffect(() => {
    if (user && !isAcceptingRef.current) {
      setIsLoading(false);
    }
  }, [user]);

  const handleAccept = async () => {
    // 1. Case: Not logged in
    if (!user) {
      try {
        setIsLoading(true);
        await loginWithGoogle();
        // loader will be disabled by the useEffect above once user is loaded
      } catch {
        setIsLoading(false);
      }
      return;
    }

    // 2. Case: Already a member
    if (isAlreadyMember && invitation) {
      setIsLoading(true);
      isAcceptingRef.current = true;
      setCurrentBandById(invitation.bandId);
      router.push('/');
      return;
    }

    // 3. Case: New membership
    try {
      setIsLoading(true);
      isAcceptingRef.current = true;
      const response = await invitationsApi.acceptInvitation(token);
      await loadProfile();
      setCurrentBandById(response.bandId);
      router.push('/');
    } catch (err: unknown) {
      setError(getErrorMessage(err) || 'Wystąpił błąd podczas akceptowania zaproszenia.');
      setIsLoading(false);
      isAcceptingRef.current = false;
    }
  };

  return {
    invitation,
    isLoading,
    isAlreadyMember,
    error,
    user,
    handleAccept,
    retry: fetchInvitation,
  };
};