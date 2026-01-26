"use client";

import { getErrorMessage } from "@/lib/errors";
import { create } from "zustand";
import {
  deleteSong as deleteSongApi,
  getSong,
  getSongVersions,
  updateSong as updateSongApi,
} from "../api/songs.api";
import { Song, SongVersion, UpdateSongData } from "../types";
import { useSongsStore } from "./songs.store";

interface SongWorkspaceState {
  // Song detail
  song: Song | null;
  isLoadingSong: boolean;
  songError: string | null;

  // Versions
  versions: SongVersion[];
  isLoadingVersions: boolean;
  versionsError: string | null;

  // Actions
  loadSong: (bandId: string, songId: string) => Promise<void>;
  loadVersions: (bandId: string, songId: string) => Promise<void>;
  updateSong: (bandId: string, songId: string, data: UpdateSongData) => Promise<Song>;
  deleteSong: (bandId: string, songId: string) => Promise<void>;
  refreshVersions: (bandId: string, songId: string) => Promise<void>;
  clear: () => void;
}

export const useSongWorkspaceStore = create<SongWorkspaceState>((set, get) => ({
  song: null,
  isLoadingSong: false,
  songError: null,

  versions: [],
  isLoadingVersions: false,
  versionsError: null,

  loadSong: async (bandId, songId) => {
    // Try to get from songs store first for instant feel
    const cachedSong = useSongsStore.getState().getSongById(songId);
    if (cachedSong) {
      set({ song: cachedSong, isLoadingSong: false, songError: null });
    } else {
      set({ isLoadingSong: true, songError: null });
    }

    try {
      const song = await getSong(bandId, songId);
      set({ song, isLoadingSong: false });
    } catch (error) {
      // Only set error if we don't have cached data
      if (!get().song) {
        set({ isLoadingSong: false, songError: getErrorMessage(error) });
      } else {
        set({ isLoadingSong: false });
      }
    }
  },

  loadVersions: async (bandId, songId) => {
    try {
      set({ isLoadingVersions: true, versionsError: null });
      const versions = await getSongVersions(bandId, songId);
      set({ versions, isLoadingVersions: false });
    } catch (error) {
      set({ isLoadingVersions: false, versionsError: getErrorMessage(error) });
    }
  },

  updateSong: async (bandId, songId, data) => {
    const updated = await updateSongApi(bandId, songId, data);
    set({ song: updated });

    // Keep list store in sync (no extra API call)
    useSongsStore.getState().upsertSongLocal(updated);

    return updated;
  },

  deleteSong: async (bandId, songId) => {
    await deleteSongApi(bandId, songId);

    set({ song: null, versions: [] });

    // Keep list store in sync (no extra API call)
    useSongsStore.getState().removeSongLocal(songId);
  },

  refreshVersions: async (bandId, songId) => {
    await get().loadVersions(bandId, songId);
  },

  clear: () => {
    set({
      song: null,
      isLoadingSong: false,
      songError: null,
      versions: [],
      isLoadingVersions: false,
      versionsError: null,
    });
  },
}));
