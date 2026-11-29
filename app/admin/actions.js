"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin, passwordOk, startSession, endSession } from "@/lib/auth";
import { saveRow, deleteRow, saveProfile } from "@/lib/db";
import { SECTIONS, PROFILE_FIELDS } from "@/lib/schema";

async function guard() {
  if (!(await isAdmin())) redirect("/admin");
}

export async function login(formData) {
  if (passwordOk(formData.get("password"))) {
    await startSession();
    redirect("/admin");
  }
  redirect("/admin?error=1");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

export async function save(formData) {
  await guard();
  const table = String(formData.get("table"));
  if (!SECTIONS[table]) return;
  await saveRow(table, Object.fromEntries(formData));
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function remove(formData) {
  await guard();
  const table = String(formData.get("table"));
  if (!SECTIONS[table]) return;
  await deleteRow(table, formData.get("id"));
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updateProfile(formData) {
  await guard();
  await saveProfile(Object.fromEntries(PROFILE_FIELDS.map((f) => [f.name, formData.get(f.name)])));
  revalidatePath("/");
  revalidatePath("/admin");
}
