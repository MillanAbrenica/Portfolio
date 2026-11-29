import { isAdmin } from "@/lib/auth";
import { getProfile, listRows } from "@/lib/db";
import { SECTIONS, PROFILE_FIELDS } from "@/lib/schema";
import { login, logout, save, remove, updateProfile } from "./actions";
import ThemeToggle from "@/components/ThemeToggle";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin — Portfolio", robots: { index: false, follow: false } };

function Field({ f, value }) {
  const common = { name: f.name, defaultValue: value ?? "" };
  return (
    <label>
      {f.label}
      {f.type === "textarea" ? <textarea {...common} /> : <input type={f.type === "number" ? "number" : "text"} {...common} />}
    </label>
  );
}

export default async function Admin({ searchParams }) {
  const sp = await searchParams;

  if (!(await isAdmin())) {
    return (
      <div className="wrap admin">
        <div className="card login">
          <h1 className="gtext">Admin</h1>
          <p style={{ color: "var(--muted)", marginTop: 0 }}>Sign in to edit your portfolio.</p>
          <form action={login} className="row">
            <label>Password<input type="password" name="password" autoFocus required /></label>
            {sp?.error && <div className="err">Wrong password.</div>}
            <button className="btn primary" type="submit">Sign in</button>
          </form>
          <p style={{ marginBottom: 0 }}><a href="/" style={{ color: "var(--muted)" }}>← back to site</a></p>
        </div>
      </div>
    );
  }

  const profile = await getProfile();
  const sectionRows = Object.fromEntries(
    await Promise.all(Object.keys(SECTIONS).map(async (t) => [t, await listRows(t)]))
  );

  return (
    <div className="wrap admin">
      <div className="top">
        <div>
          <h1 className="gtext">Edit portfolio</h1>
          <div style={{ color: "var(--muted)" }}>Changes appear on the site instantly.</div>
        </div>
        <div className="actions">
          <a className="btn" href="/" target="_blank">View site ↗</a>
          <form action={logout}><button className="btn" type="submit">Log out</button></form>
          <ThemeToggle />
        </div>
      </div>

      <div className="anchors">
        <a className="chip" href="#profile">Profile</a>
        {Object.entries(SECTIONS).map(([k, c]) => <a key={k} className="chip" href={`#${k}`}>{c.label}</a>)}
      </div>

      <h2 id="profile">Profile</h2>
      <form action={updateProfile} className="card row">
        {PROFILE_FIELDS.map((f) => <Field key={f.name} f={f} value={profile[f.name]} />)}
        <div className="actions"><button className="btn primary" type="submit">Save profile</button></div>
      </form>

      {Object.entries(SECTIONS).map(([table, cfg]) => (
        <div key={table}>
          <h2 id={table}>{cfg.label}</h2>
          {sectionRows[table].map((row) => (
            <details key={row.id} className="card">
              <summary>{cfg.title(row) || "(untitled)"} <small>order {row.sort}</small></summary>
              <form action={save} className="row">
                <input type="hidden" name="table" value={table} />
                <input type="hidden" name="id" value={row.id} />
                {cfg.fields.map((f) => <Field key={f.name} f={f} value={row[f.name]} />)}
                <div className="actions">
                  <button className="btn primary" type="submit">Save</button>
                  <button className="btn danger" type="submit" formAction={remove}>Delete</button>
                </div>
              </form>
            </details>
          ))}
          <details className="card">
            <summary>+ Add new {cfg.label.toLowerCase()} entry</summary>
            <form action={save} className="row">
              <input type="hidden" name="table" value={table} />
              {cfg.fields.map((f) => <Field key={f.name} f={f} value={f.type === "number" ? 99 : ""} />)}
              <div className="actions"><button className="btn primary" type="submit">Add</button></div>
            </form>
          </details>
        </div>
      ))}
    </div>
  );
}
