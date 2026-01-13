import { api } from '@/lib/api-client';
import { Band } from '@/types/band';

export const bandsApi = {
  createBand: async (name: string): Promise<Band> => {
    return api.post<Band>('/bands', { name });
  },
  getBands: async (): Promise<Band[]> => {
    return api.get<Band[]>('/bands');
  },
};

