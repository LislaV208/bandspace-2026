import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers";
import { getUserProfileServer } from "@/services/user.server";
import { cookies } from "next/headers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BandSpace",
  description: "System operacyjny dla Twojego zespołu.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUserProfileServer();
  const cookieStore = await cookies();
  const lastBandId = cookieStore.get('lastBandId')?.value;

  return (
    <html lang="pl" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} antialiased min-h-screen bg-background text-foreground`}>
        <Providers initialUser={user} initialBandId={lastBandId}>
          {children}
        </Providers>
      </body>
    </html>
  );
}