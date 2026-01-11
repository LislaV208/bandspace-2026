import { AuthGuard } from "@/features/auth/components/AuthGuard";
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
  // const user = await getUserProfileServer();
  // const cookieStore = await cookies();
  // const session = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  // const lastBandId = cookieStore.get("lastBandId")?.value;

  // const authListener = useAuthStore((state) => state.listenToAuthChanges);

  // useEffect(() => {
  //   api.setTokenProvider(() => authService.getToken());
  //   const unsubscribe = authListener();

  //   return () => unsubscribe();
  // }, [authListener]);

  return (
    <html lang="pl" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <AuthGuard> {children} </AuthGuard>
        {/* <Providers initialUser={user} initialBandId={lastBandId}> */}
        {/* {children} */}
        {/* </Providers> */}
      </body>
    </html>
  );
}
