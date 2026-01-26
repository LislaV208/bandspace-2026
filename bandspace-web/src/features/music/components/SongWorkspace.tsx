"use client";

import { AppActionButton } from "@/components/AppActionButton";
import { EditButton } from "@/components/EditButton";
import { AppPage } from "@/components/layout/AppPage";
import { useBand } from "@/features/bands/band-session.store";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useSongWorkspaceStore } from "../stores/song-workspace.store";
import { UpdateSongData } from "../types";
import { SongDialog } from "./SongDialog";
import { SongComments } from "./workspace/SongComments";
import { SongHeaderMeta } from "./workspace/SongHeaderMeta";
import { SongHeaderTitle } from "./workspace/SongHeaderTitle";
import { SongVersions } from "./workspace/SongVersions";

interface SongWorkspaceProps {
  songId: string;
}

export const SongWorkspace: React.FC<SongWorkspaceProps> = ({ songId }) => {
  const router = useRouter();
  const { currentBand } = useBand();
  const {
    song,
    isLoadingSong,
    loadSong,
    updateSong,
    deleteSong,
    clear,
  } = useSongWorkspaceStore();

  useEffect(() => {
    if (!currentBand?.id) return;
    loadSong(currentBand.id, songId);

    return () => {
      clear();
    };
  }, [clear, currentBand?.id, loadSong, songId]);

  const deleteSongAction = async () => {
    if (!currentBand?.id) return;
    await deleteSong(currentBand.id, songId);
    router.push("/music");
  };

  const updateSongAction = async (data: UpdateSongData) => {
    if (!currentBand?.id) return;
    await updateSong(currentBand.id, songId, data);
  };

  return (
    <AppPage
      title={
        song ? (
          <SongHeaderTitle
            song={song}
            onDelete={deleteSongAction}
            editAction={
              <SongDialog
                initialData={song}
                onSubmit={updateSongAction}
                title="Edytuj utwór"
                description="Zmień dane utworu."
                submitLabel="Zapisz zmiany"
                trigger={<EditButton title="Edytuj utwór" />}
              />
            }
          />
        ) : null
      }
      meta={song ? <SongHeaderMeta song={song} /> : null}
      backHref="/music"
      actions={<AppActionButton>Tekst utworu</AppActionButton>}
      isLoading={isLoadingSong && !song} // Pełny loader tylko gdy nie mamy jeszcze danych utworu
    >
      {song && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          <SongVersions song={song} />
          <SongComments songId={songId} />
        </div>
      )}
    </AppPage>
  );
};