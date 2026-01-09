export type SongStatus = 'SKETCH' | 'IN_PROGRESS' | 'READY';
export type VersionType = 'DEMO' | 'REHEARSAL' | 'MIX' | 'MASTER';

export interface SongVersionAuthor {
  id: string;
  displayName: string | null;
  photoURL: string | null;
}

export interface SongVersion {
  id: string;
  name: string;
  type: VersionType;
  changelog: string | null;
  fileUrl: string; // Signed URL do odtwarzania
  uploadedBy: SongVersionAuthor;
  createdAt: string;
}

export interface Song {
  id: string;
  title: string;
  status: SongStatus;
  bpm: number | null;
  key: string | null;
  lyrics: string | null;
  bandId: string;
  latestVersion: SongVersion | null; // Zmieniono z tablicy na pojedynczy obiekt
  createdAt: string;
  updatedAt: string;
}

export interface CreateSongData {
  title: string;
  status?: SongStatus;
  bpm?: number;
  key?: string;
  lyrics?: string;
  file?: File;
  versionType?: VersionType;
}

export type UpdateSongData = Partial<CreateSongData>;

// DTO do tworzenia nowej wersji
export interface CreateSongVersionData {
  name: string;
  storageKey: string; // Klucz pliku w R2 (nie URL!)
  type?: VersionType;
  changelog?: string;
}

// Odpowiedź z endpointu /upload-url
export interface UploadUrlResponse {
  uploadUrl: string;
  storageKey: string;
}