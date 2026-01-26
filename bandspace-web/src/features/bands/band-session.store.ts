"use client";

import { useUserProfileStore } from "@/features/user-profile/stores/user-profile.store";
import { Band, Member } from "@/types/band";
import { useCallback, useEffect, useMemo } from "react";
import { create } from "zustand";

interface BandSessionState {
  preferredBandId: string | null;
  setPreferredBandId: (bandId: string | null) => void;
}

const STORAGE_KEY = "lastBandId";

const getStoredBandId = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORAGE_KEY);
};

const setStoredBandId = (bandId: string | null) => {
  if (typeof window === "undefined") return;
  if (bandId) {
    localStorage.setItem(STORAGE_KEY, bandId);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
};

const useBandSessionStore = create<BandSessionState>((set) => ({
  preferredBandId: null,
  setPreferredBandId: (bandId) => set({ preferredBandId: bandId }),
}));

interface UseBandResult {
  currentBand: Band | null;
  currentMember: Member | null;
  setCurrentBandById: (bandId: string) => void;
}

export const useBand = (): UseBandResult => {
  const user = useUserProfileStore((s) => s.data);
  const preferredBandId = useBandSessionStore((s) => s.preferredBandId);
  const setPreferredBandId = useBandSessionStore((s) => s.setPreferredBandId);

  const resolvedBandId = useMemo(() => {
    const memberships = user?.memberships ?? [];
    if (memberships.length === 0) return null;

    if (preferredBandId && memberships.some((m) => m.band.id === preferredBandId)) {
      return preferredBandId;
    }

    const storedId = getStoredBandId();
    if (storedId && memberships.some((m) => m.band.id === storedId)) {
      return storedId;
    }

    return memberships[0].band.id;
  }, [user, preferredBandId]);

  useEffect(() => {
    setStoredBandId(resolvedBandId);
  }, [resolvedBandId]);

  const setCurrentBandById = useCallback(
    (bandId: string) => {
      setPreferredBandId(bandId);
      setStoredBandId(bandId);
    },
    [setPreferredBandId]
  );

  const currentMembership = useMemo(() => {
    if (!user?.memberships || !resolvedBandId) return null;
    return user.memberships.find((m) => m.band.id === resolvedBandId) || null;
  }, [user, resolvedBandId]);

  return {
    currentBand: currentMembership?.band ?? null,
    currentMember: currentMembership,
    setCurrentBandById,
  };
};
