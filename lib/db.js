import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { SECTIONS } from "./schema";
import { PROFILE, PROJECTS, CERTIFICATIONS, SKILLS, EDUCATION } from "./seed";

const DIR = path.join(process.cwd(), "data");
const SEED = { projects: PROJECTS, certifications: CERTIFICATIONS, skills: SKILLS, education: EDUCATION };

const g = globalThis;

function open() {
  fs.mkdirSync(DIR, { recursive: true });
  const db = new Database(path.join(DIR, "portfolio.db"));
  db.pragma("journal_mode = WAL");

  db.exec(`CREATE TABLE IF NOT EXISTS profile (key TEXT PRIMARY KEY, value TEXT NOT NULL DEFAULT '');`);
  for (const [table, cfg] of Object.entries(SECTIONS)) {
    const cols = cfg.fields
      .map((f) => `${f.name} ${f.type === "number" ? "INTEGER DEFAULT 0" : "TEXT NOT NULL DEFAULT ''"}`)
      .join(", ");
    db.exec(`CREATE TABLE IF NOT EXISTS ${table} (id INTEGER PRIMARY KEY AUTOINCREMENT, ${cols});`);
  }

  // Seed once, only into empty tables (never overwrites what you edit later).
  const hasProfile = db.prepare("SELECT COUNT(*) c FROM profile").get().c > 0;
  if (!hasProfile) {
    const ins = db.prepare("INSERT INTO profile (key, value) VALUES (?, ?)");
    for (const [k, v] of Object.entries(PROFILE)) ins.run(k, v);
  }
  for (const [table, rows] of Object.entries(SEED)) {
    if (db.prepare(`SELECT COUNT(*) c FROM ${table}`).get().c > 0) continue;
    const names = SECTIONS[table].fields.map((f) => f.name);
    const ins = db.prepare(`INSERT INTO ${table} (${names.join(",")}) VALUES (${names.map((n) => "@" + n).join(",")})`);
    for (const r of rows) ins.run(r);
  }
  return db;
}

export function getDb() {
  if (!g.__portfolioDb) g.__portfolioDb = open();
  return g.__portfolioDb;
}

export function getProfile() {
  const rows = getDb().prepare("SELECT key, value FROM profile").all();
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export function listRows(table) {
  if (!SECTIONS[table]) throw new Error("Unknown section");
  return getDb().prepare(`SELECT * FROM ${table} ORDER BY sort ASC, id ASC`).all();
}

export function saveRow(table, data) {
  const cfg = SECTIONS[table];
  if (!cfg) throw new Error("Unknown section");
  const names = cfg.fields.map((f) => f.name);
  const vals = Object.fromEntries(
    cfg.fields.map((f) => [f.name, f.type === "number" ? parseInt(data[f.name], 10) || 0 : String(data[f.name] ?? "").trim()])
  );
  const db = getDb();
  if (data.id) {
    db.prepare(`UPDATE ${table} SET ${names.map((n) => `${n}=@${n}`).join(",")} WHERE id=@id`).run({ ...vals, id: Number(data.id) });
  } else {
    db.prepare(`INSERT INTO ${table} (${names.join(",")}) VALUES (${names.map((n) => "@" + n).join(",")})`).run(vals);
  }
}

export function deleteRow(table, id) {
  if (!SECTIONS[table]) throw new Error("Unknown section");
  getDb().prepare(`DELETE FROM ${table} WHERE id=?`).run(Number(id));
}

export function saveProfile(data) {
  const up = getDb().prepare("INSERT INTO profile (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value");
  for (const [k, v] of Object.entries(data)) up.run(k, String(v ?? "").trim());
}
