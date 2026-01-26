import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { getSong } from "../api/songs.api";
import { useSongsContext } from "../context/SongsContext";
import { Song, UpdateSongData } from "../types";

interface UseSongWorkspaceResult {
  song: Song | null;
  isLoading: boolean;
  error: string | null;
  deleteSongAction: () => Promise<void>;
  updateSongAction: (data: UpdateSongData) => Promise<void>;
}

export const useSongWorkspace = (
  bandId: string | undefined,
  songId: string
): UseSongWorkspaceResult => {
  const router = useRouter();
  const { getSongById, removeSong, editSong } = useSongsContext();

  // Use context data only for initialization to provide "instant" feel if available
  // We DO NOT sync with context updates to avoid render loops caused by unstable context references
  const initialSong = getSongById(songId);

  const [song, setSong] = useState<Song | null>(initialSong || null);
  const [isLoading, setIsLoading] = useState(!initialSong);
  const [error, setError] = useState<string | null>(null);
  const songRef = useRef<Song | null>(initialSong || null);

  useEffect(() => {
    songRef.current = song;
  }, [song]);

  const fetchSong = useCallback(async () => {
    if (!bandId) return;

    // Only set loading if we don't have data
    if (!songRef.current) setIsLoading(true);

    try {
      setError(null);
      const songData = await getSong(bandId, songId);
      setSong(songData);
    } catch (err) {
      console.error(err);
      if (!songRef.current) {
        setError("Nie udało się pobrać danych utworu.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [bandId, songId]);

  useEffect(() => {
    fetchSong();
  }, [fetchSong]);

  const deleteSongAction = async () => {
    try {
      await removeSong(songId);
      router.push("/music");
    } catch (err) {
      console.error(err);
      throw err; // Re-throw to let the UI (DeleteButton) handle/log the error if needed
    }
  };

  const updateSongAction = async (data: UpdateSongData) => {
    try {
      const updated = await editSong(songId, data);
      setSong(updated);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return {
    song,
    isLoading,
    error,
    deleteSongAction,
    updateSongAction,
  };
};
