import { getErrorMessage } from "@/lib/errors";
import { initAdmin } from "@/lib/firebase-admin";
import { SESSION_COOKIE_NAME } from "@/lib/routes";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  // 2 weeks in milliseconds
  const SESSION_COOKIE_LIFETIME = 60 * 60 * 24 * 14 * 1000;

  try {
    const { idToken } = await request.json();
    const admin = await initAdmin();

    // Verify ID token first (security check)
    await admin.auth().verifyIdToken(idToken);

    // Create Session Cookie
    const sessionCookie = await admin.auth().createSessionCookie(idToken, {
      expiresIn: SESSION_COOKIE_LIFETIME,
    });

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, sessionCookie, {
      maxAge: SESSION_COOKIE_LIFETIME / 1000, // seconds
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: getErrorMessage(error) },
      { status: 401 }
    );
  }
}
