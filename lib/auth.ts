import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminAuth, adminDb } from "@/lib/firebase/admin";

const cookieName = process.env.SESSION_COOKIE_NAME || "dsfd_admin_session";

export async function getCurrentAdmin() {
  const cookieStore = await cookies();
  const session = cookieStore.get(cookieName)?.value;

  if (!session) return null;

  try {
    const decoded = await adminAuth.verifySessionCookie(session, true);
    const userSnap = await adminDb.collection("users").doc(decoded.uid).get();

    if (!userSnap.exists) return null;

    const user = userSnap.data();

    if (!user?.isAdmin) return null;

    return {
      uid: decoded.uid,
      email: decoded.email || user.email || "",
      name: user.name || decoded.name || "Admin",
    };
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/login");
  }

  return admin;
}