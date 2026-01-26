"use client";

import React, { useEffect } from "react";
import { MusicPlayer } from "@/features/music/components/MusicPlayer";
import { useBand } from "@/features/bands/band-session.store";
import { useMusicPlayerStore } from "@/features/music/stores/music-player.store";

export default function MusicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentBand } = useBand();
  const reset = useMusicPlayerStore((s) => s.reset);

  useEffect(() => {
    return () => {
      reset();
    };
  }, [reset]);

  useEffect(() => {
    if (!currentBand?.id) return;
    reset();
  }, [currentBand?.id, reset]);

  return (
    <div className="relative pb-24">
      {/* pb-24 to make space for sticky player */}
      {children}
      <MusicPlayer />
    </div>
  );
}
