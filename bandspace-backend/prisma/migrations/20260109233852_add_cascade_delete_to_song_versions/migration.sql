-- DropForeignKey
ALTER TABLE "SongVersion" DROP CONSTRAINT "SongVersion_songId_fkey";

-- AddForeignKey
ALTER TABLE "SongVersion" ADD CONSTRAINT "SongVersion_songId_fkey" FOREIGN KEY ("songId") REFERENCES "Song"("id") ON DELETE CASCADE ON UPDATE CASCADE;
