"use client";

import React, { createContext, useContext, useState, useRef, useEffect } from "react";
import { Song, SongVersion } from "../types";

interface Track {
  song: Song;
  version: SongVersion;
}

interface MusicPlayerContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  playTrack: (song: Song, version: SongVersion) => void;
  togglePlay: () => void;
  pause: () => void;
  // Opcjonalnie można dodać seek, volume, duration itp.
}

const MusicPlayerContext = createContext<MusicPlayerContextType | undefined>(undefined);

export const MusicPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Inicjalizacja elementu Audio (tylko raz)
  useEffect(() => {
    audioRef.current = new Audio();
    
    // Obsługa końca utworu
    audioRef.current.onended = () => {
      setIsPlaying(false);
    };

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const playTrack = (song: Song, version: SongVersion) => {
    if (!audioRef.current) return;

    // Jeśli klikamy ten sam utwór, tylko toggle
    if (currentTrack?.version.id === version.id) {
      togglePlay();
      return;
    }

    // Nowy utwór
    setCurrentTrack({ song, version });
    audioRef.current.src = version.fileUrl;
    audioRef.current.load(); // Ważne dla Safari/Mobile
    
    // Promise play handling (zapobiega błędom "Play request was interrupted")
    const playPromise = audioRef.current.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch((error) => console.error("Playback error:", error));
    }
  };

  const togglePlay = () => {
    if (!audioRef.current || !currentTrack) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <MusicPlayerContext.Provider value={{ currentTrack, isPlaying, playTrack, togglePlay, pause }}>
      {children}
    </MusicPlayerContext.Provider>
  );
};

export const useMusicPlayer = () => {
  const context = useContext(MusicPlayerContext);
  if (context === undefined) {
    throw new Error("useMusicPlayer must be used within a MusicPlayerProvider");
  }
  return context;
};
