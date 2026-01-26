"use client";

import { create } from "zustand";
import { Song, SongVersion } from "../types";
import { audioPlayer } from "./music-player.audio";

export interface Track {
  song: Song;
  version: SongVersion;
}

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

const initAudio = (set: (state: Partial<MusicPlayerState>) => void) => {
  audioPlayer.configure({
    onTimeUpdate: (time) => set({ currentTime: time }),
    onDuration: (duration) => set({ duration }),
    onPlayState: (isPlaying) => set({ isPlaying }),
  });
  audioPlayer.init();
};

export const useMusicPlayerStore = create<MusicPlayerState>((set, get) => ({
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  playlist: [],
  context: null,

  init: () => {
    initAudio(set);
  },

  setPlaylist: (songs, context) => {
    set({ playlist: songs, context });
  },

  setTrackFromSong: (song, options) => {
    if (!song.latestVersion) {
      audioPlayer.reset();
      set({ currentTrack: null, isPlaying: false, currentTime: 0, duration: 0 });
      return;
    }

    const autoplay = options?.autoplay ?? false;
    const current = get().currentTrack;

    if (current?.song.id === song.id) {
      const isSameVersion = current.version.id === song.latestVersion.id;
      if (isSameVersion) {
        if (autoplay && !get().isPlaying) {
          audioPlayer.play();
        }
        return;
      }
    }

    initAudio(set);

    set({
      currentTrack: { song, version: song.latestVersion },
      currentTime: 0,
      duration: 0,
    });

    audioPlayer.setSource(song.latestVersion.fileUrl, autoplay);
  },

  playTrack: (song, version) => {
    initAudio(set);

    // Same track -> toggle
    if (get().currentTrack?.version.id === version.id) {
      get().togglePlay();
      return;
    }

    set({ currentTrack: { song, version }, currentTime: 0, duration: 0 });

    // always autoplay when user explicitly clicks play
    audioPlayer.setSource(version.fileUrl, true);
  },

  togglePlay: () => {
    initAudio(set);
    if (!get().currentTrack) return;

    if (get().isPlaying) {
      audioPlayer.pause();
    } else {
      audioPlayer.play();
    }
  },

  pause: () => {
    initAudio(set);
    audioPlayer.pause();
  },

  seek: (time) => {
    initAudio(set);
    audioPlayer.seek(time);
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
    audioPlayer.reset();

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
