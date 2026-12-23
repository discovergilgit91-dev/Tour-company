"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin/auth";
import { isUuid, updateRecord } from "@/lib/admin/data";
import { isStatus, type RecordKind } from "@/lib/admin/records";

export async function adminSignOut() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch {
    // Cookies are what matter; Supabase being unreachable doesn't block signing out.
  }
  redirect("/admin/login?signed_out=1");
}

export type UpdateState = { ok: boolean; message: string | null; savedAt: number };

const TABLE: Record<RecordKind, { table: "bookings" | "trip_requests"; path: string }> = {
  booking: { table: "bookings", path: "/admin/bookings" },
  trip_request: { table: "trip_requests", path: "/admin/trip-requests" },
};

/** Status + private notes for one booking or trip request. Staff only. */
export async function updateRecordAction(_previous: UpdateState, formData: FormData): Promise<UpdateState> {
  await requireAdmin();

  const kind = formData.get("kind");
  const id = String(formData.get("id") ?? "");
  const status = formData.get("status");
  const notes = String(formData.get("notes") ?? "").slice(0, 5000);

  if ((kind !== "booking" && kind !== "trip_request") || !isUuid(id) || !isStatus(status)) {
    return { ok: false, message: "That update wasn't valid. Refresh the page and try again.", savedAt: Date.now() };
  }

  const target = TABLE[kind];
  const saved = await updateRecord(target.table, id, { status, notes });
  if (!saved) return { ok: false, message: "Couldn't save. Please try again.", savedAt: Date.now() };

  revalidatePath("/admin");
  revalidatePath(target.path);
  revalidatePath(`${target.path}/${id}`);
  return { ok: true, message: "Saved", savedAt: Date.now() };
}
