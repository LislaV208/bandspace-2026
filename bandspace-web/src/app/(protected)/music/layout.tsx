"use client";

import React from "react";
import { MusicPlayerProvider } from "@/features/music/context/MusicPlayerContext";
import { MusicPlayer } from "@/features/music/components/MusicPlayer";
import { SongsProvider } from "@/features/music/context/SongsContext";

export default function MusicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SongsProvider>
      <MusicPlayerProvider>
        <div className="relative min-h-screen pb-24"> 
          {/* pb-24 to make space for sticky player */}
          {children}
          <MusicPlayer />
        </div>
      </MusicPlayerProvider>
    </SongsProvider>
  );
}
