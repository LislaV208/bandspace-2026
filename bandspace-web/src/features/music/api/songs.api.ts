import { api } from "@/lib/api-client";
import {
  CreateSongData,
  CreateSongVersionData,
  Song,
  SongVersion,
  UpdateSongData,
  UploadUrlResponse,
} from "../types";

export const getSongs = async (bandId: string): Promise<Song[]> => {
  return api.get<Song[]>(`/bands/${bandId}/songs`);
};

export const getSong = async (
  bandId: string,
  songId: string
): Promise<Song> => {
  return api.get<Song>(`/bands/${bandId}/songs/${songId}`);
};

export const createSong = async (
  bandId: string,
  data: CreateSongData
): Promise<Song> => {
  return api.post<Song>(`/bands/${bandId}/songs`, data);
};

export const updateSong = async (
  bandId: string,
  songId: string,
  data: UpdateSongData
): Promise<Song> => {
  return api.patch<Song>(`/bands/${bandId}/songs/${songId}`, data);
};

export const deleteSong = async (
  bandId: string,
  songId: string
): Promise<void> => {
  return api.delete(`/bands/${bandId}/songs/${songId}`);
};

// --- Version Management ---

export const getSongVersions = async (
  bandId: string,
  songId: string
): Promise<SongVersion[]> => {
  return api.get<SongVersion[]>(`/bands/${bandId}/songs/${songId}/versions`);
};

export const getUploadUrl = async (
  bandId: string,
  fileName: string,
  contentType: string
): Promise<UploadUrlResponse> => {
  return api.post<UploadUrlResponse>(`/bands/${bandId}/songs/upload-url`, {
    fileName,
    contentType,
  });
};

export const createSongVersion = async (
  bandId: string,
  songId: string,
  data: CreateSongVersionData
): Promise<SongVersion> => {
  return api.post<SongVersion>(
    `/bands/${bandId}/songs/${songId}/versions`,
    data
  );
};
