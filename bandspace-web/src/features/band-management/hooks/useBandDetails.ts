import { useEffect, useState } from "react";
import { getBandDetails } from "../api/band-api";
import { BandDetails } from "../types";

interface UseBandDetailsResult {
  details: BandDetails | null;
  isLoading: boolean;
  error: string | null;
}

export const useBandDetails = (bandId: string | undefined): UseBandDetailsResult => {
  const [details, setDetails] = useState<BandDetails | null>(null);
  const [isLoading, setIsLoading] = useState(!!bandId);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!bandId) {
        setDetails(null);
        setIsLoading(false);
        return;
    }

    const fetchDetails = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getBandDetails(bandId);
        setDetails(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load band details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [bandId]);

  return { details, isLoading, error };
};
