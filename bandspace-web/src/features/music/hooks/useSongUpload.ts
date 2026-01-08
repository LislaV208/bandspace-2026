import { useState } from "react";
import { getUploadUrl, createSongVersion } from "../api/songs.api";
import { VersionType } from "../types";

interface UseSongUploadResult {
  isUploading: boolean;
  progress: number;
  uploadError: string | null;
  uploadVersion: (
    bandId: string, 
    songId: string, 
    file: File, 
    metadata: { name: string; type: VersionType; changelog?: string }
  ) => Promise<void>;
}

export const useSongUpload = (): UseSongUploadResult => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0); // 0-100
  const [uploadError, setUploadError] = useState<string | null>(null);

  const uploadVersion = async (
    bandId: string, 
    songId: string, 
    file: File, 
    metadata: { name: string; type: VersionType; changelog?: string }
  ) => {
    setIsUploading(true);
    setUploadError(null);
    setProgress(0);

    try {
      // 1. Pobierz Signed URL
      const { uploadUrl, storageKey } = await getUploadUrl(bandId, file.name, file.type);
      setProgress(10);

      // 2. Upload do R2 (PUT)
      // Używamy XMLHttpRequest dla obsługi progressu, fetch nie ma łatwego progressu
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", uploadUrl, true);
        xhr.setRequestHeader("Content-Type", file.type);

        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            const percentComplete = (e.loaded / e.total) * 100;
            // Skalujemy progress od 10% do 90% (zostawiamy 10% na finalizację)
            setProgress(10 + (percentComplete * 0.8));
          }
        };

        xhr.onload = () => {
          if (xhr.status === 200) {
            resolve();
          } else {
            reject(new Error(`Błąd przesyłania: status ${xhr.status}`));
          }
        };

        xhr.onerror = () => reject(new Error("Błąd sieci podczas przesyłania"));
        xhr.send(file);
      });

      setProgress(95);

      // 3. Rejestracja wersji w API
      await createSongVersion(bandId, songId, {
        name: metadata.name,
        storageKey: storageKey,
        type: metadata.type,
        changelog: metadata.changelog,
      });

      setProgress(100);
    } catch (err) {
      const error = err as Error;
      console.error(error);
      setUploadError(error.message || "Wystąpił błąd podczas przesyłania pliku.");
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  return { isUploading, progress, uploadError, uploadVersion };
};
