"use client";

import { AppBadge } from "@/components/AppBadge";
import { DeleteButton } from "@/components/DeleteButton";
import React from "react";
import { Song } from "../../types";

interface SongHeaderTitleProps {
  song: Song;
  onDelete: () => Promise<void>;
  editAction?: React.ReactNode;
}

const statusConfig: Record<
  string,
  { label: string; variant: "success" | "warning" | "neutral" }
> = {
  READY: { label: "Gotowy", variant: "success" },
  IN_PROGRESS: { label: "W trakcie", variant: "warning" },
  SKETCH: { label: "Szkic", variant: "neutral" },
};

export const SongHeaderTitle: React.FC<SongHeaderTitleProps> = ({
  song,
  onDelete,
  editAction,
}) => {
  const config = statusConfig[song.status] || {
    label: song.status,
    variant: "neutral",
  };

  return (
    <div className="flex items-center gap-4">
      {/* Tytuł - dziedziczy style 2xl font-bold z AppPage */}
      <span>{song.title}</span>

      {/* Badge w tej samej linii */}
      <AppBadge variant={config.variant as "success" | "warning" | "neutral"}>
        {config.label}
      </AppBadge>

      {/* Przyciski akcji - zawsze widoczne, wyrównane do środka */}
      <div className="flex items-center gap-1.5 ml-2">
        {editAction}

        <DeleteButton
          onConfirm={onDelete}
          dialogTitle="Usuń utwór"
          dialogDescription={`Czy na pewno chcesz usunąć utwór "${song.title}"?`}
          title="Usuń utwór"
        />
      </div>
    </div>
  );
};
