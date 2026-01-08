'use client';

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { Band, Member } from '@/types/band';
import Cookies from 'js-cookie';

interface BandContextType {
  currentBand: Band | null;
  currentMember: Member | null;
  memberships: Member[];
  isLoading: boolean;
  setCurrentBandById: (id: string) => void;
  refreshBands: () => Promise<void>;
}

const BandContext = createContext<BandContextType | undefined>(undefined);

export const BandProvider: React.FC<{ children: React.ReactNode; initialBandId?: string }> = ({ children, initialBandId }) => {
  const { user, isLoading: isAuthLoading } = useAuth();
  const [isLocalLoading, setIsLocalLoading] = useState(false);
  const lastMemberships = React.useRef<Member[]>(user?.memberships || []);

  // Update last known memberships if available
  if (user?.memberships) {
    lastMemberships.current = user.memberships;
  }

  // 1. Initialize synchronously with server-provided ID or first available band
  const [currentBandId, setCurrentBandId] = useState<string | null>(() => {
    if (user && user.memberships && user.memberships.length > 0) {
      // 1. Try server-provided preference
      if (initialBandId) {
        const exists = user.memberships.some(m => m.band.id === initialBandId);
        if (exists) return initialBandId;
      }
      // 2. Default to first band
      return user.memberships[0].band.id;
    }
    return null;
  });

  // 2. Update currentBandId if it was null but memberships became available (e.g. after first band creation)
  useEffect(() => {
    if (!currentBandId && user?.memberships && user.memberships.length > 0) {
      setCurrentBandId(user.memberships[0].band.id);
    }
  }, [user, currentBandId]);

  const setCurrentBandById = (id: string) => {
    setCurrentBandId(id);
    Cookies.set('lastBandId', id, { expires: 365, sameSite: 'lax' });
  };

  // Use sticky memberships to prevent UI flash during logout
  const memberships = useMemo(() => user?.memberships || lastMemberships.current || [], [user]);

  const currentMember = useMemo(() => 
    memberships.find(m => m.band.id === currentBandId) || null
  , [memberships, currentBandId]);

  const currentBand = useMemo(() => currentMember?.band || null, [currentMember]);

  const refreshBands = async () => {
    // In this simple architecture, memberships are part of the User object.
    // To refresh bands, we actually need to refresh the user profile.
    // This is handled by AuthContext if we trigger a re-fetch.
    // For now, after creating a band, we can just window.location.reload() 
    // or extend AuthContext to provide a refresh method.
  };

  const value = {
    currentBand,
    currentMember,
    memberships,
    isLoading: isAuthLoading || isLocalLoading,
    setCurrentBandById,
    refreshBands,
  };

  return (
    <BandContext.Provider value={value}>
      {children}
    </BandContext.Provider>
  );
};

export const useBand = () => {
  const context = useContext(BandContext);
  if (context === undefined) {
    throw new Error('useBand must be used within a BandProvider');
  }
  return context;
};
