"use client";

import { useBand } from "@/context/BandContext";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { createSong, getSongs, updateSong, deleteSong } from "../api/songs.api";
import { CreateSongData, Song, UpdateSongData } from "../types";

interface SongsContextType {
  songs: Song[];
  isLoading: boolean;
  error: string | null;
  getSongById: (id: string) => Song | undefined;
  refreshSongs: () => Promise<void>;
  addSong: (data: CreateSongData) => Promise<Song>;
  editSong: (id: string, data: UpdateSongData) => Promise<Song>;
  removeSong: (id: string) => Promise<void>;
}

const SongsContext = createContext<SongsContextType | undefined>(undefined);

export const SongsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { currentBand } = useBand();
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(!!currentBand?.id);
  const [error, setError] = useState<string | null>(null);

  const fetchSongs = useCallback(async () => {
    if (!currentBand) {
      setSongs([]);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const data = await getSongs(currentBand.id);
      setSongs(data);
    } catch (err) {
      console.error(err);
      setError("Nie udało się pobrać listy utworów.");
    } finally {
      setIsLoading(false);
    }
  }, [currentBand]);

  useEffect(() => {
    fetchSongs();
  }, [fetchSongs]);

  const getSongById = useCallback((id: string) => {
    return songs.find((s) => s.id === id);
  }, [songs]);

  const addSong = async (data: CreateSongData): Promise<Song> => {
    if (!currentBand) throw new Error("Brak wybranego zespołu");
    try {
      const newSong = await createSong(currentBand.id, data);
      setSongs((prev) => [newSong, ...prev]);
      return newSong;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const editSong = async (id: string, data: UpdateSongData): Promise<Song> => {
    if (!currentBand) throw new Error("Brak wybranego zespołu");
    try {
      const updatedSong = await updateSong(currentBand.id, id, data);
      setSongs((prev) => prev.map((s) => (s.id === id ? updatedSong : s)));
      return updatedSong;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const removeSong = async (id: string): Promise<void> => {
    if (!currentBand) throw new Error("Brak wybranego zespołu");
    try {
      await deleteSong(currentBand.id, id);
      setSongs((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return (
    <SongsContext.Provider
      value={{
        songs,
        isLoading,
        error,
        getSongById,
        refreshSongs: fetchSongs,
        addSong,
        editSong,
        removeSong,
      }}
    >
      {children}
    </SongsContext.Provider>
  );
};

export const useSongsContext = () => {
  const context = useContext(SongsContext);
  if (context === undefined) {
    throw new Error("useSongsContext must be used within a SongsProvider");
  }
  return context;
};
