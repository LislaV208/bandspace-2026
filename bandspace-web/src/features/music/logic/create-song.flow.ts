import { createSong, getUploadUrl, createSongVersion } from "../api/songs.api";
import { CreateSongData, Song, VersionType } from "../types";

const uploadFileToSignedUrl = async (uploadUrl: string, file: File) => {
  const response = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": file.type,
    },
    body: file,
  });

  if (!response.ok) {
    throw new Error(`Błąd przesyłania: status ${response.status}`);
  }
};

export interface CreateSongFlowResult {
  song: Song;
  shouldRefresh: boolean;
}

export const createSongFlow = async (
  bandId: string,
  data: CreateSongData
): Promise<CreateSongFlowResult> => {
  const { file, versionType, ...payload } = data;

  const song = await createSong(bandId, payload);

  if (!file) {
    return { song, shouldRefresh: false };
  }

  const { uploadUrl, storageKey } = await getUploadUrl(
    bandId,
    file.name,
    file.type
  );

  await uploadFileToSignedUrl(uploadUrl, file);

  await createSongVersion(bandId, song.id, {
    name: file.name,
    storageKey,
    type: (versionType || "DEMO") as VersionType,
    changelog: "Wersja początkowa",
  });

  return { song, shouldRefresh: true };
};
