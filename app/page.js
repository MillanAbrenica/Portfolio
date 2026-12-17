import { getProfile, listRows } from "@/lib/db";
import ThemeToggle from "@/components/ThemeToggle";
import Image from "next/image";
import ProjectList from "@/components/ProjectList";
import CertList from "@/components/CertList";
import Effects from "@/components/Effects";

export const dynamic = "force-dynamic"; // always show the latest data from the database

// split on commas, but not inside (parentheses)
const split = (s) => s.split(/,(?![^()]*\))/).map((x) => x.trim()).filter(Boolean);
const href = (l) => (/^https?:\/\//.test(l) ? l : `https://${l}`);

export default async function Home() {
  const [p, projects, certs, skills, education] = await Promise.all([
    getProfile(),
    listRows("projects"),
    listRows("certifications"),
    listRows("skills"),
    listRows("education"),
  ]);
  const nameParts = (p.name ?? "").trim().split(/\s+/);
  const first = nameParts.slice(0, 2).join(" ");
  const rest = nameParts.slice(2).join(" ");
  const phoneHref = p.phone.replace(/[^\d+]/g, "");
  const skillCount = skills.reduce((n, s) => n + split(s.items).length, 0);

  return (
    <>
      <Effects />
      <a className="skip" href="#top">Skip to content</a>

      <header className="nav">
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label={`${p.name} — back to top`}>
            <span className="brand-mark" aria-hidden="true">M</span>
            <span className="brand-text">{p.name}</span>
          </a>
          <nav className="links" aria-label="Sections">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#certs">Certifications</a>
            <a href="#education">Education</a>
          </nav>
          <div className="nav-end">
            <a className="btn primary nav-cta" href="#contact">Contact</a>
            <ThemeToggle />
          </div>
        </div>
        <div className="progress" aria-hidden="true"><i /></div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              {p.status && <span className="badge"><i className="dot" />{p.status}</span>}
              <p className="kicker">Hello, I&apos;m</p>
              <h1>
                {first}
                {rest && <><br /><span>{rest}</span></>}
              </h1>
              {p.headline && <p className="headline">{p.headline}</p>}
              <div className="cta">
                <a className="btn primary" href="#projects">View projects</a>
                <a className="btn" href="#contact">Get in touch</a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait">
                <span className="portrait-ring" aria-hidden="true" />
                <div className="portrait-frame">
                  <div className="flip">
                    <Image className="ph-light" src="/me-light.jpg" alt={p.name} width={640} height={640} priority />
                    <Image className="ph-dark" src="/me-night.jpg" alt="" aria-hidden="true" width={640} height={640} priority />
                  </div>
                </div>
              </div>

              <aside className="query" aria-label="Portfolio at a glance">
                <div className="term">
                  <div className="term-head">
                    <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
                    <span className="term-file">portfolio.sql</span>
                  </div>
                  <pre>
                    <span className="kw">SELECT</span> * <span className="kw">FROM</span> millan{"\n"}
                    <span className="kw">WHERE</span> status = <span className="str">&apos;open_for_ojt&apos;</span>;{"\n"}
                    <span className="cm">-- 1 row returned</span>
                  </pre>
                  <table>
                    <thead><tr><th>Projects</th><th>Skills</th><th>Certs</th></tr></thead>
                    <tbody>
                      <tr>
                        <td className="n">{projects.length}</td>
                        <td className="n">{skillCount}</td>
                        <td className="n">{certs.length}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="wrap">
            <div className="section-head reveal" data-num="01">
              <span className="section-tag">About</span>
              <h2>Data, systems, and the screens people use.</h2>
            </div>
          </div>
          <div className="about-bento reveal">
            <article className="bento about-bio">
              <div className="bio-top">
                <span className="bio-label"><i aria-hidden="true" />Profile</span>
                <span className="bio-file">~/about.md</span>
              </div>
              <p>{p.summary}</p>
              <div className="bio-sign">
                <Image className="bio-avatar bio-avatar-light" src="/me-light.jpg" alt="" aria-hidden="true" width={88} height={88} />
                <Image className="bio-avatar bio-avatar-dark" src="/me-night.jpg" alt="" aria-hidden="true" width={88} height={88} />
                <span className="bio-identity">
                  <strong>{p.name}</strong>
                  {p.status ? (
                    <small><i className="bio-dot" aria-hidden="true" />{p.status}</small>
                  ) : p.headline ? (
                    <small>{p.headline}</small>
                  ) : null}
                </span>
              </div>
            </article>

            <div className="about-facts">
              <div className="bento fact-tile">
                <span className="tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></svg>
                </span>
                <div className="tile-copy">
                  <span className="tile-label">Location</span>
                  <strong className="tile-value">{p.location}</strong>
                </div>
              </div>

              <div className="bento fact-tile">
                <span className="tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.8 2.6 4.2 5.6 4.2 9s-1.4 6.4-4.2 9c-2.8-2.6-4.2-5.6-4.2-9S9.2 5.6 12 3Z" /></svg>
                </span>
                <div className="tile-copy">
                  <span className="tile-label">Languages</span>
                  <strong className="tile-value">{p.languages}</strong>
                </div>
              </div>

              <div className="bento fact-tile wide">
                <span className="tile-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.2" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
                </span>
                <div className="tile-copy">
                  <span className="tile-label">Focus</span>
                  <strong className="tile-value">{p.headline}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="wrap">
            <div className="section-head reveal" data-num="02">
              <span className="section-tag">Projects</span>
              <h2>Things I&apos;ve built and shipped.</h2>
            </div>
          </div>
          <ProjectList projects={projects} />
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="wrap">
            <div className="section-head reveal" data-num="03">
              <span className="section-tag">Skills</span>
              <h2>Tools I work with every day.</h2>
            </div>
          </div>
          <div className="skills-board reveal">
            {skills.map((s, i) => {
                const items = split(s.items);
                const chars = items.reduce((n, x) => n + x.length, 0);
                // keep the scroll speed roughly steady from row to row
                const dur = Math.max(14, Math.round(items.length * 3 + chars * 0.22));
                return (
                  <div
                    key={s.id}
                    className="skill-row"
                    style={{ "--dur": `${dur}s`, "--dir": i % 2 ? "reverse" : "normal" }}
                  >
                    <div className="skill-label">
                      <h3>{s.category}</h3>
                    </div>
                    <div className="skill-viewport">
                      <div className="skill-track">
                        {Array.from({ length: 4 }, (_, copy) => (
                          <div className="skill-set" key={copy} aria-hidden={copy > 0 ? "true" : undefined}>
                            {items.map((x, j) => (
                              <span className="skill-item" key={`${copy}-${j}`}>{x}</span>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
            })}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certs" className="section">
          <div className="wrap">
            <div className="section-head reveal" data-num="04">
              <span className="section-tag">Certifications</span>
              <h2>Proof I keep learning.</h2>
            </div>
          </div>
          <CertList certs={certs} />
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <div className="wrap">
            <div className="section-head reveal" data-num="05">
              <span className="section-tag">Education</span>
              <h2>Where I&apos;m studying.</h2>
            </div>
          </div>
          <div className="edu-board">
            {education.map((e) => (
              <article key={e.id} className="edu reveal">
                <div className="edu-period">
                  <span className="tag">{e.period}</span>
                </div>
                <div className="edu-main">
                  <h3>{e.degree}</h3>
                  <div className="meta">{e.school}</div>
                  {e.details && (
                    <>
                      <div className="edu-sub">Coursework &amp; honors</div>
                      <div className="chips">
                        {split(e.details).map((d) => <span className="chip" key={d}>{d}</span>)}
                      </div>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="contact-band reveal" data-num="06">
            <div className="contact-label">
              <span className="section-tag">Contact</span>
            </div>
            <div className="contact-main">
              <h2>Let&apos;s build something together.</h2>
              <p>I&apos;m looking for an OJT placement where I can learn from a real team and contribute from day one.</p>
              <div className="cta">
                <a className="btn primary" href={`mailto:${p.email}`}>{p.email}</a>
                <a className="btn" href={`tel:${phoneHref}`}>{p.phone}</a>
                {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
                {p.linkedin && <a className="btn" href={p.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
                {p.facebook && (/^(https?:\/\/|(www\.)?(facebook|fb)\.com)/i.test(p.facebook)
                  ? <a className="btn" href={href(p.facebook)} target="_blank" rel="noopener noreferrer">Facebook</a>
                  : <span className="btn static">Facebook: {p.facebook}</span>)}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} {p.name}</span>
          <span className="footer-links">
            <span>Built with Next.js</span>
            <a href="/admin">Admin</a>
          </span>
        </div>
      </footer>
    </>
  );
}
