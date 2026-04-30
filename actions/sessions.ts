"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Timestamp } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";
import { requireAdmin } from "@/lib/auth";
import type { CongressSession } from "@/types/session";

function toIso(value: unknown) {
  if (!value) return "";

  if (
    typeof value === "object" &&
    value !== null &&
    "toDate" in value &&
    typeof value.toDate === "function"
  ) {
    return value.toDate().toISOString();
  }

  return String(value);
}

export async function getSessions(): Promise<CongressSession[]> {
  await requireAdmin();

  const snap = await adminDb
    .collection("session")
    .orderBy("startTime", "asc")
    .get();

  return snap.docs.map((doc) => {
    const data = doc.data();

    return {
      id: doc.id,
      title: data.title || "",
      description: data.description || "",
      location: data.location || "",
      imageUrl: data.imageUrl || "",
      presenters: Array.isArray(data.presenters) ? data.presenters : [],
      startTime: toIso(data.startTime),
      endTime: toIso(data.endTime),
    };
  });
}

export async function getSessionById(id: string): Promise<CongressSession | null> {
  await requireAdmin();

  const doc = await adminDb.collection("session").doc(id).get();

  if (!doc.exists) return null;

  const data = doc.data();

  if (!data) return null;

  return {
    id: doc.id,
    title: data.title || "",
    description: data.description || "",
    location: data.location || "",
    imageUrl: data.imageUrl || "",
    presenters: Array.isArray(data.presenters) ? data.presenters : [],
    startTime: toIso(data.startTime),
    endTime: toIso(data.endTime),
  };
}

export async function createSession(formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") || "");
  const description = String(formData.get("description") || "");
  const location = String(formData.get("location") || "");
  const imageUrl = String(formData.get("imageUrl") || "");
  const presentersRaw = String(formData.get("presenters") || "");
  const startTime = String(formData.get("startTime") || "");
  const endTime = String(formData.get("endTime") || "");

  const presenters = presentersRaw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  await adminDb.collection("session").add({
    title,
    description,
    location,
    imageUrl,
    presenters,
    startTime: Timestamp.fromDate(new Date(startTime)),
    endTime: Timestamp.fromDate(new Date(endTime)),
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/sessions");

  redirect("/dashboard/sessions");
}

export async function updateSession(id: string, formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") || "");
  const description = String(formData.get("description") || "");
  const location = String(formData.get("location") || "");
  const imageUrl = String(formData.get("imageUrl") || "");
  const presentersRaw = String(formData.get("presenters") || "");
  const startTime = String(formData.get("startTime") || "");
  const endTime = String(formData.get("endTime") || "");

  const presenters = presentersRaw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  await adminDb.collection("session").doc(id).update({
    title,
    description,
    location,
    imageUrl,
    presenters,
    startTime: Timestamp.fromDate(new Date(startTime)),
    endTime: Timestamp.fromDate(new Date(endTime)),
    updatedAt: Timestamp.now(),
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/sessions");
  revalidatePath(`/dashboard/sessions/${id}/edit`);

  redirect("/dashboard/sessions");
}

export async function deleteSession(id: string) {
  await requireAdmin();

  await adminDb.collection("session").doc(id).delete();

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/sessions");
}