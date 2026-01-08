import { api } from '@/lib/api-client';
import { Band } from '@/types/band';

export const createBand = async (name: string): Promise<Band> => {
  return api.post<Band>('/bands', { name });
};

export const getMyBands = async (): Promise<Band[]> => {
  return api.get<Band[]>('/bands');
};
