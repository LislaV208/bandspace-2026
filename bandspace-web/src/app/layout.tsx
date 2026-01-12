import { AuthGuard } from "@/components/AuthUserGuard";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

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
  return (
    <html lang="pl" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <AuthGuard> {children} </AuthGuard>
      </body>
    </html>
  );
}
