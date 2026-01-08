import { Invitations } from "@/features/invitations/Invitations";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dołącz do zespołu | BandSpace",
  description: "Zaakceptuj zaproszenie do zespołu w BandSpace.",
};

interface InvitePageProps {
  params: Promise<{
    token: string;
  }>;
}

export default async function InvitePage({ params }: InvitePageProps) {
  const { token } = await params;

  return <Invitations token={token} />;
}
