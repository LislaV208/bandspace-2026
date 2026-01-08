import { SongWorkspace } from "@/features/music/components/SongWorkspace";

interface PageProps {
  params: Promise<{ songId: string }>;
}

export default async function SongPage({ params }: PageProps) {
  const { songId } = await params;
  
  return <SongWorkspace songId={songId} />;
}
