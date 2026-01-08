import { useCallback, useEffect, useState } from "react";
import { getSongVersions } from "../api/songs.api";
import { SongVersion } from "../types";

export const useSongVersions = (bandId: string | undefined, songId: string) => {
  const [versions, setVersions] = useState<SongVersion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!bandId) return;

    const fetchVersions = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await getSongVersions(bandId, songId);
        setVersions(data);
      } catch (err) {
        const error = err as Error;
        console.error(error);
        setError(error.message || "Nie udało się pobrać wersji utworu.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchVersions();
  }, [bandId, songId]);

  const refreshVersions = useCallback(async () => {
    if (!bandId) return;
    try {
      setIsLoading(true);
      setError(null);
      const data = await getSongVersions(bandId, songId);
      setVersions(data);
    } catch (err) {
      const error = err as Error;
      console.error(error);
      setError(error.message || "Nie udało się pobrać wersji utworu.");
    } finally {
      setIsLoading(false);
    }
  }, [bandId, songId]);

  return { versions, isLoading, error, refreshVersions };
};
