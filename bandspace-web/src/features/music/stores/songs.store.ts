"use client";

import { getErrorMessage } from "@/lib/errors";
import { create } from "zustand";
import {
  deleteSong as deleteSongApi,
  getSongs,
  updateSong as updateSongApi,
} from "../api/songs.api";
import { createSongFlow } from "../logic/create-song.flow";
import { CreateSongData, Song, UpdateSongData } from "../types";

interface SongsState {
  data: Song[];
  isLoading: boolean;
  error: string | null;
  loadSongs: (bandId: string | null | undefined) => Promise<void>;
  createSong: (bandId: string, data: CreateSongData) => Promise<Song>;
  updateSong: (bandId: string, songId: string, data: UpdateSongData) => Promise<Song>;
  deleteSong: (bandId: string, songId: string) => Promise<void>;
  getSongById: (songId: string) => Song | undefined;
}

export const useSongsStore = create<SongsState>((set, get) => ({
  data: [],
  isLoading: false,
  error: null,

  loadSongs: async (bandId) => {
    if (!bandId) {
      set({ data: [], isLoading: false, error: null });
      return;
    }

    try {
      set({ isLoading: true, error: null });
      const songs = await getSongs(bandId);
      set({ data: songs, isLoading: false });
    } catch (error) {
      set({ isLoading: false, error: getErrorMessage(error) });
    }
  },

  createSong: async (bandId, data) => {
    const { song, shouldRefresh } = await createSongFlow(bandId, data);

    if (shouldRefresh) {
      await get().loadSongs(bandId);
    } else {
      set((state) => ({ data: [song, ...state.data] }));
    }

    return song;
  },

  updateSong: async (bandId, songId, data) => {
    const updated = await updateSongApi(bandId, songId, data);
    set((state) => ({
      data: state.data.map((s) => (s.id === songId ? updated : s)),
    }));
    return updated;
  },

  deleteSong: async (bandId, songId) => {
    await deleteSongApi(bandId, songId);
    set((state) => ({ data: state.data.filter((s) => s.id !== songId) }));
  },

  getSongById: (songId) => {
    return get().data.find((s) => s.id === songId);
  },
}));
