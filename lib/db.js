import postgres from "postgres";
import { SECTIONS } from "./schema";

const g = globalThis;

export function getDb() {
  if (!g.__portfolioDb) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    // prepare: false keeps this compatible with Supabase's transaction pooler.
    g.__portfolioDb = postgres(process.env.DATABASE_URL, { prepare: false });
  }
  return g.__portfolioDb;
}

export async function getProfile() {
  const rows = await getDb().unsafe("SELECT key, value FROM profile");
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export async function listRows(table) {
  if (!SECTIONS[table]) throw new Error("Unknown section");
  return getDb().unsafe(`SELECT * FROM ${table} ORDER BY sort ASC, id ASC`);
}

export async function saveRow(table, data) {
  const cfg = SECTIONS[table];
  if (!cfg) throw new Error("Unknown section");
  const names = cfg.fields.map((f) => f.name);
  const vals = cfg.fields.map((f) =>
    f.type === "number" ? parseInt(data[f.name], 10) || 0 : String(data[f.name] ?? "").trim()
  );
  const db = getDb();
  if (data.id) {
    await db.unsafe(
      `UPDATE ${table} SET ${names.map((n, i) => `${n}=$${i + 1}`).join(",")} WHERE id=$${names.length + 1}`,
      [...vals, Number(data.id)]
    );
  } else {
    await db.unsafe(
      `INSERT INTO ${table} (${names.join(",")}) VALUES (${names.map((_, i) => `$${i + 1}`).join(",")})`,
      vals
    );
  }
}

export async function deleteRow(table, id) {
  if (!SECTIONS[table]) throw new Error("Unknown section");
  await getDb().unsafe(`DELETE FROM ${table} WHERE id=$1`, [Number(id)]);
}

export async function saveProfile(data) {
  const db = getDb();
  await db.begin(async (tx) => {
    for (const [k, v] of Object.entries(data)) {
      await tx.unsafe(
        "INSERT INTO profile (key,value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value",
        [k, String(v ?? "").trim()]
      );
    }
  });
}
