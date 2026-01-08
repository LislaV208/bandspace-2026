import { api } from '@/lib/api-client';

export interface BandInvitation {
  id: string;
  token: string;
  bandId: string;
  expiresAt: string; // ISO date string from JSON
  usedCount: number;
  daysRemaining: number;
}

export const createInvitation = async (bandId: string): Promise<BandInvitation> => {
  return api.post<BandInvitation>(`/bands/${bandId}/invitations`, {});
};
