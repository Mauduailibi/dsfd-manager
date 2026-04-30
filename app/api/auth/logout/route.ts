import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const cookieName = process.env.SESSION_COOKIE_NAME || "dsfd_admin_session";

export async function POST() {
  const cookieStore = await cookies();

  cookieStore.delete(cookieName);

  return NextResponse.json({ success: true });
}