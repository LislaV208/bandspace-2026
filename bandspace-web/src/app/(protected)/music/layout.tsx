"use client";

import React from "react";
import { MusicPlayer } from "@/features/music/components/MusicPlayer";
import { SongsProvider } from "@/features/music/context/SongsContext";

export default function MusicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SongsProvider>
      <div className="relative pb-24">
        {/* pb-24 to make space for sticky player */}
        {children}
        <MusicPlayer />
      </div>
    </SongsProvider>
  );
}
