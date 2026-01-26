"use client";

import { create } from "zustand";
import { Song, SongVersion } from "../types";

export interface Track {
  song: Song;
  version: SongVersion;
}

let audio: HTMLAudioElement | null = null;
let isInitialized = false;

interface MusicPlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;

  init: () => void;
  playTrack: (song: Song, version: SongVersion) => void;
  togglePlay: () => void;
  pause: () => void;
  seek: (time: number) => void;
}

export const useMusicPlayerStore = create<MusicPlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,

  init: () => {
    if (isInitialized) return;

    audio = new Audio();

    const handleEnded = () => set({ isPlaying: false });
    const handleTimeUpdate = () => {
      if (!audio) return;
      set({ currentTime: audio.currentTime });
    };
    const handleLoadedMetadata = () => {
      if (!audio) return;
      set({ duration: audio.duration });
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    isInitialized = true;
  },

  playTrack: (song, version) => {
    get().init();
    if (!audio) return;

    // Same track -> toggle
    if (get().currentTrack?.version.id === version.id) {
      get().togglePlay();
      return;
    }

    set({ currentTrack: { song, version }, currentTime: 0, duration: 0 });

    audio.src = version.fileUrl;
    audio.load();

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => set({ isPlaying: true }))
        .catch((error) => {
          // Playback can fail due to browser policies; keep state consistent
          console.error("Playback error:", error);
          set({ isPlaying: false });
        });
    }
  },

  togglePlay: () => {
    get().init();
    if (!audio || !get().currentTrack) return;

    if (get().isPlaying) {
      audio.pause();
      set({ isPlaying: false });
    } else {
      audio.play();
      set({ isPlaying: true });
    }
  },

  pause: () => {
    get().init();
    if (!audio) return;
    audio.pause();
    set({ isPlaying: false });
  },

  seek: (time) => {
    get().init();
    if (!audio) return;
    audio.currentTime = time;
    set({ currentTime: time });
  },
}));
