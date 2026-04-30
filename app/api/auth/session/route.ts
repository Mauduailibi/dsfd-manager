import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { adminAuth, adminDb } from "@/lib/firebase/admin";

const cookieName = process.env.SESSION_COOKIE_NAME || "dsfd_admin_session";

export async function POST(request: Request) {
  const { idToken } = await request.json();

  if (!idToken) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const decoded = await adminAuth.verifyIdToken(idToken);
  const userSnap = await adminDb.collection("users").doc(decoded.uid).get();

  if (!userSnap.exists || !userSnap.data()?.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const expiresIn = 1000 * 60 * 60 * 24 * 5;
  const sessionCookie = await adminAuth.createSessionCookie(idToken, {
    expiresIn,
  });

  const cookieStore = await cookies();

  cookieStore.set(cookieName, sessionCookie, {
    maxAge: expiresIn / 1000,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return NextResponse.json({ success: true });
}