"use client";

import { useUserProfileStore } from "@/features/user-profile/stores/user-profile.store";
import { Band, Member } from "@/types/band";
import { useCallback, useEffect, useMemo } from "react";
import { create } from "zustand";

interface BandSessionState {
  activeBandId: string | null;
  setActiveBandId: (bandId: string | null) => void;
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

export const resolveActiveBandId = (memberships: Member[], persistedId: string | null) => {
  if (memberships.length === 0) return null;
  if (persistedId && memberships.some((m) => m.band.id === persistedId)) return persistedId;
  return memberships[0].band.id;
};

const useBandSessionStore = create<BandSessionState>((set) => ({
  activeBandId: getStoredBandId(),
  setActiveBandId: (bandId) => set({ activeBandId: bandId }),
}));

interface UseBandResult {
  currentBand: Band | null;
  currentMember: Member | null;
  setCurrentBandById: (bandId: string) => void;
}

export const useBand = (): UseBandResult => {
  const user = useUserProfileStore((s) => s.data);
  const activeBandId = useBandSessionStore((s) => s.activeBandId);
  const setActiveBandId = useBandSessionStore((s) => s.setActiveBandId);

  const resolvedBandId = useMemo(() => {
    const memberships = user?.memberships ?? [];
    return resolveActiveBandId(memberships, activeBandId);
  }, [user, activeBandId]);

  useEffect(() => {
    setStoredBandId(resolvedBandId);
    if (resolvedBandId !== activeBandId) {
      setActiveBandId(resolvedBandId);
    }
  }, [resolvedBandId, activeBandId, setActiveBandId]);

  const setCurrentBandById = useCallback(
    (bandId: string) => {
      setActiveBandId(bandId);
      setStoredBandId(bandId);
    },
    [setActiveBandId]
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
