"use client";

import { create } from "zustand";
import { Song, SongVersion } from "../types";

export interface Track {
  song: Song;
  version: SongVersion;
}

let audio: HTMLAudioElement | null = null;
let isInitialized = false;
let loadToken = 0;
let pendingCanPlayHandler: (() => void) | null = null;

type PlayerContext = "list" | "detail" | null;

interface MusicPlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playlist: Song[];
  context: PlayerContext;

  init: () => void;
  setPlaylist: (songs: Song[], context: PlayerContext) => void;
  setTrackFromSong: (song: Song, options?: { autoplay?: boolean }) => void;
  playTrack: (song: Song, version: SongVersion) => void;
  togglePlay: () => void;
  pause: () => void;
  seek: (time: number) => void;
  next: () => Song | null;
  prev: () => Song | null;
  reset: () => void;
}

const scheduleAutoplay = (
  autoplay: boolean,
  token: number,
  set: (state: Partial<MusicPlayerState>) => void
) => {
  if (!audio) return;

  if (pendingCanPlayHandler) {
    audio.removeEventListener("canplay", pendingCanPlayHandler);
    pendingCanPlayHandler = null;
  }

  if (!autoplay) {
    set({ isPlaying: false });
    return;
  }

  pendingCanPlayHandler = () => {
    if (!audio) return;
    if (token !== loadToken) return;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (token === loadToken) set({ isPlaying: true });
        })
        .catch((error) => {
          if (token !== loadToken) return;
          if (error?.name !== "AbortError") {
            console.error("Playback error:", error);
          }
          set({ isPlaying: false });
        });
    }
  };

  audio.addEventListener("canplay", pendingCanPlayHandler, { once: true });
};

export const useMusicPlayerStore = create<MusicPlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  playlist: [],
  context: null,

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



  setPlaylist: (songs, context) => {
    set({ playlist: songs, context });
  },

  setTrackFromSong: (song, options) => {
    if (!song.latestVersion) {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audio.src = "";
      }
      loadToken += 1;
      if (pendingCanPlayHandler && audio) {
        audio.removeEventListener("canplay", pendingCanPlayHandler);
        pendingCanPlayHandler = null;
      }
      set({ currentTrack: null, isPlaying: false, currentTime: 0, duration: 0 });
      return;
    }

    const autoplay = options?.autoplay ?? false;
    const current = get().currentTrack;

    if (current?.song.id === song.id) {
      const isSameVersion = current.version.id === song.latestVersion.id;
      if (isSameVersion) {
        if (autoplay && !get().isPlaying) {
          get().togglePlay();
        }
        return;
      }
    }

    get().init();
    if (!audio) return;

    set({
      currentTrack: { song, version: song.latestVersion },
      currentTime: 0,
      duration: 0,
    });

    loadToken += 1;
    const token = loadToken;

    audio.pause();
    audio.currentTime = 0;
    audio.src = song.latestVersion.fileUrl;
    audio.load();

    // schedule autoplay after canplay (avoid AbortError)
    scheduleAutoplay(autoplay, token, set);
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

    loadToken += 1;
    const token = loadToken;

    audio.pause();
    audio.currentTime = 0;
    audio.src = version.fileUrl;
    audio.load();

    // always autoplay when user explicitly clicks play
    scheduleAutoplay(true, token, set);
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

  next: () => {
    const playable = get().playlist.filter((song) => song.latestVersion);
    if (playable.length === 0) return null;

    const currentId = get().currentTrack?.song.id;
    const currentIndex = currentId
      ? playable.findIndex((song) => song.id === currentId)
      : -1;

    const nextIndex =
      currentIndex === -1 ? 0 : Math.min(currentIndex + 1, playable.length);

    if (nextIndex >= playable.length) return null;

    const nextSong = playable[nextIndex];
    get().setTrackFromSong(nextSong, { autoplay: get().isPlaying });
    return nextSong;
  },

  prev: () => {
    const playable = get().playlist.filter((song) => song.latestVersion);
    if (playable.length === 0) return null;

    const currentId = get().currentTrack?.song.id;
    const currentIndex = currentId
      ? playable.findIndex((song) => song.id === currentId)
      : -1;

    const prevIndex =
      currentIndex === -1
        ? playable.length - 1
        : Math.max(currentIndex - 1, -1);

    if (prevIndex < 0) return null;

    const prevSong = playable[prevIndex];
    get().setTrackFromSong(prevSong, { autoplay: get().isPlaying });
    return prevSong;
  },

  reset: () => {
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.src = "";
    }

    loadToken += 1;
    if (pendingCanPlayHandler && audio) {
      audio.removeEventListener("canplay", pendingCanPlayHandler);
      pendingCanPlayHandler = null;
    }

    set({
      currentTrack: null,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      playlist: [],
      context: null,
    });
  },
}));
