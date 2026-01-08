import { api } from '@/lib/api-client';

export interface InvitationResponse {
  token: string;
  bandId: string;
  bandName: string;
  expiresAt: string;
}

export interface AcceptInvitationResponse {
  status: 'success' | 'already_member';
  bandId: string;
}

export const getInvitation = async (token: string): Promise<InvitationResponse> => {
  return api.get<InvitationResponse>(`/invitations/${token}`);
};

export const acceptInvitation = async (token: string): Promise<AcceptInvitationResponse> => {
  return api.post<AcceptInvitationResponse>(`/invitations/${token}/accept`, {});
};
