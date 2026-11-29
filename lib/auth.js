import crypto from "node:crypto";
import { cookies } from "next/headers";

const NAME = "admin_session";
const secret = () => process.env.SESSION_SECRET || "dev-secret";
const sign = () => crypto.createHmac("sha256", secret()).update("admin").digest("hex");

export function passwordOk(input) {
  const a = crypto.createHash("sha256").update(String(input)).digest();
  const b = crypto.createHash("sha256").update(process.env.ADMIN_PASSWORD || "").digest();
  return Boolean(process.env.ADMIN_PASSWORD) && crypto.timingSafeEqual(a, b);
}

export async function startSession() {
  (await cookies()).set(NAME, sign(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function endSession() {
  (await cookies()).delete(NAME);
}

export async function isAdmin() {
  const v = (await cookies()).get(NAME)?.value;
  if (!v) return false;
  const a = Buffer.from(v), b = Buffer.from(sign());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
