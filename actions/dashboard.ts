"use server";

import { adminDb } from "@/lib/firebase/admin";
import { requireAdmin } from "@/lib/auth";

export async function getDashboardStats() {
  await requireAdmin();

  const usersSnap = await adminDb.collection("users").get();
  const sessionsSnap = await adminDb.collection("session").get();

  let totalFavorites = 0;

  usersSnap.forEach((doc) => {
    const data = doc.data();
    if (Array.isArray(data.favorites)) {
      totalFavorites += data.favorites.length;
    }
  });

  return {
    usersCount: usersSnap.size,
    sessionsCount: sessionsSnap.size,
    favoritesCount: totalFavorites,
  };
}