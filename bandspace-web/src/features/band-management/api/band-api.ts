import { api } from "@/lib/api-client";
import { BandDetails } from "../types";

export const getBandDetails = async (bandId: string): Promise<BandDetails> => {
  return api.get<BandDetails>(`/bands/${bandId}`);
};
