"use client";

import { useBand } from "@/features/bands/band-session.store";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  createSong,
  getSongs,
  updateSong,
  deleteSong,
} from "../api/songs.api";
import { useSongUpload } from "../hooks/useSongUpload";
import { CreateSongData, Song, UpdateSongData, VersionType } from "../types";

interface SongsContextType {
  songs: Song[];
  isLoading: boolean;
  error: string | null;
  uploadState: {
    isUploading: boolean;
    progress: number;
    error: string | null;
  };
  getSongById: (id: string) => Song | undefined;
  refreshSongs: () => Promise<void>;
  addSong: (data: CreateSongData) => Promise<Song>;
  editSong: (id: string, data: UpdateSongData) => Promise<Song>;
  removeSong: (id: string) => Promise<void>;
  uploadSongVersion: (
    bandId: string,
    songId: string,
    file: File,
    metadata: { name: string; type: VersionType; changelog?: string }
  ) => Promise<void>;
}

const SongsContext = createContext<SongsContextType | undefined>(undefined);

export const SongsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { currentBand } = useBand();
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(!!currentBand?.id);
  const [error, setError] = useState<string | null>(null);

  // Integracja hooka uploadu
  const {
    uploadVersion,
    isUploading: isUploadingFile,
    progress: uploadProgress,
    uploadError,
  } = useSongUpload();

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

  const getSongById = useCallback(
    (id: string) => {
      return songs.find((s) => s.id === id);
    },
    [songs]
  );

  const addSong = async (data: CreateSongData): Promise<Song> => {
    if (!currentBand) throw new Error("Brak wybranego zespołu");
    try {
      // 1. Utwórz sam utwór
      const newSong = await createSong(currentBand.id, data);

      // 2. Jeśli jest plik, prześlij go i utwórz wersję
      if (data.file) {
        try {
          await uploadVersion(currentBand.id, newSong.id, data.file, {
            name: data.file.name,
            type: data.versionType || "DEMO",
            changelog: "Wersja początkowa",
          });
          // Po uploadzie musimy odświeżyć listę, aby pobrać utwór ze zaktualizowaną wersją
          // (endpoint createSong zwraca pusty utwór bez wersji)
          await fetchSongs();
          // Zwracamy zaktualizowany obiekt z tablicy (jeśli fetch zdążył) lub ten nowy
          return newSong;
        } catch (uploadErr) {
          console.error("Błąd uploadu wersji początkowej:", uploadErr);
          // Nie rzucamy błędu dalej, bo utwór został utworzony.
          // UI powinno obsłużyć informację o tym, że plik się nie dodał.
        }
      }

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
        uploadState: {
          isUploading: isUploadingFile,
          progress: uploadProgress,
          error: uploadError,
        },
        getSongById,
        refreshSongs: fetchSongs,
        addSong,
        editSong,
        removeSong,
        uploadSongVersion: uploadVersion,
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
