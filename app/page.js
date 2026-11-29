import { getProfile, listRows } from "@/lib/db";
import ThemeToggle from "@/components/ThemeToggle";
import Image from "next/image";
import Effects from "@/components/Effects";

export const dynamic = "force-dynamic"; // always show the latest data from the database

// split on commas, but not inside (parentheses)
const split = (s) => s.split(/,(?![^()]*\))/).map((x) => x.trim()).filter(Boolean);
const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);
const href = (l) => (/^https?:\/\//.test(l) ? l : `https://${l}`);

export default async function Home() {
  const [p, projects, certs, skills, education] = await Promise.all([
    getProfile(),
    listRows("projects"),
    listRows("certifications"),
    listRows("skills"),
    listRows("education"),
  ]);
  const first = p.name.split(" ")[0] + " " + (p.name.split(" ")[1] ?? "");
  const rest = p.name.split(" ").slice(2).join(" ");
  const phoneHref = p.phone.replace(/[^\d+]/g, "");

  return (
    <>
      <Effects />
      <nav className="nav">
        <a className="logo gtext" href="#top">mm.</a>
        <div className="links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#certs">Certs</a>
          <a href="#education">Education</a>
          <a className="keep" href="#contact">Contact</a>
        </div>
        <ThemeToggle />
      </nav>

      <main id="top">
        {/* HERO */}
        <header className="hero">
          <div className="wrap hero-grid">
            <div>
              {p.status && <span className="badge"><i className="dot" />{p.status}</span>}
              <h1>
                <span className="mid">Hi, I&apos;m</span>
                <span className="gtext">{first}</span>
                {rest && <><br />{rest}</>}
              </h1>
              <p className="headline">{p.headline}<span className="caret" /></p>
              <div className="cta">
                <a className="btn primary" href="#projects">See my work</a>
                <a className="btn" href="#contact">Get in touch</a>
              </div>
            </div>

            <div>
              <div className="photo">
                <Image src="/me.jpg" alt={p.name} width={520} height={520} priority />
              </div>
            <div className="card query">
              <div className="term">
                <div className="bar"><b /><b /><b /><span>portfolio.sql</span></div>
                <pre>
                  <span className="kw">SELECT</span> * <span className="kw">FROM</span> mac{"\n"}
                  <span className="kw">WHERE</span> status = <span className="str">&apos;open_for_ojt&apos;</span>;{"\n"}
                  <span className="cm">-- 1 row returned</span>
                </pre>
                <table>
                  <thead><tr><th>projects</th><th>skills</th><th>certs</th></tr></thead>
                  <tbody><tr><td className="n gtext">{projects.length}</td><td className="n gtext">{skills.reduce((n, s) => n + split(s.items).length, 0)}</td><td className="n gtext">{certs.length}</td></tr></tbody>
                </table>
              </div>
            </div>
            </div>
          </div>
        </header>

        {/* ABOUT */}
        <section id="about" className="wrap reveal">
          <div className="eyebrow">01 · About</div>
          <h2>Data, systems, <span className="gtext">and the screens people use.</span></h2>
          <div className="about">
            <div className="card"><p>{p.summary}</p></div>
            <div className="card facts">
              <div className="fact"><small>Location</small><span>{p.location}</span></div>
              <div className="fact"><small>Languages</small><span>{p.languages}</span></div>
              <div className="fact"><small>Focus</small><span>{p.headline}</span></div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="wrap">
          <div className="eyebrow reveal">02 · Projects</div>
          <h2 className="reveal">Things I&apos;ve <span className="gtext">built &amp; shipped.</span></h2>
          <div className="projects">
            {projects.map((pr, i) => (
              <article key={pr.id} className="card project reveal">
                <div className="idx gtext">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  {pr.kind && <div className="kind">{pr.kind}</div>}
                  <h3>{pr.title}</h3>
                  <p className="role">{pr.role}</p>
                  <ul>{lines(pr.bullets).map((b, j) => <li key={j}>{b}</li>)}</ul>
                  <div className="chips">{split(pr.stack).map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                  {pr.link && <a className="visit gtext" href={href(pr.link)} target="_blank" rel="noopener noreferrer">{pr.link} <span>→</span></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="wrap">
          <div className="eyebrow reveal">03 · Skills</div>
          <h2 className="reveal">My <span className="gtext">toolbox.</span></h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.id} className="card reveal">
                <h3>{s.category}</h3>
                <div className="chips">{split(s.items).map((x) => <span className="chip" key={x}>{x}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CERTS */}
        <section id="certs" className="wrap">
          <div className="eyebrow reveal">04 · Certifications</div>
          <h2 className="reveal">Proof I <span className="gtext">keep learning.</span></h2>
          <div className="timeline-scroll" tabIndex={0} aria-label="Certifications list, scrollable">
          <div className="timeline">
            {certs.map((c) => (
              <div key={c.id} className="card cert reveal">
                <i className="node" />
                <div><h3>{c.name}</h3><p>{c.issuer}</p></div>
                <span className={`tag ${c.status === "Awarded" ? "" : "done"}`}>{c.status} · {c.date}</span>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="wrap">
          <div className="eyebrow reveal">05 · Education</div>
          <h2 className="reveal">Where I&apos;m <span className="gtext">studying.</span></h2>
          {education.map((e) => (
            <div key={e.id} className="card edu reveal" style={{ marginBottom: 18 }}>
              <span className="tag">{e.period}</span>
              <h3>{e.degree}</h3>
              <div className="meta">{e.school}</div>
              {e.details && <>
                <p style={{ margin: "16px 0 10px", fontFamily: "var(--mono)", fontSize: ".8rem", color: "var(--muted)" }}>COURSEWORK & HONORS</p>
                <div className="chips">{split(e.details).map((d) => <span className="chip" key={d}>{d}</span>)}</div>
              </>}
            </div>
          ))}
        </section>

        {/* CONTACT */}
        <section id="contact" className="wrap reveal">
          <div className="card contact">
            <div className="eyebrow" style={{ justifyContent: "center" }}>06 · Contact</div>
            <h2>Let&apos;s build something <span className="gtext">together.</span></h2>
            <p>I&apos;m looking for an OJT placement where I can learn from a real team and contribute from day one.</p>
            <div className="cta">
              <a className="btn primary" href={`mailto:${p.email}`}>{p.email}</a>
              <a className="btn" href={`tel:${phoneHref}`}>{p.phone}</a>
              {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
              {p.linkedin && <a className="btn" href={p.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
            </div>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {p.name} · built with Next.js · <a href="/admin">admin</a></footer>
    </>
  );
}
