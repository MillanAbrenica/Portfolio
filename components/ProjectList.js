"use client";
import { useState } from "react";

const split = (s) => s.split(/,(?![^()]*\))/).map((x) => x.trim()).filter(Boolean);
const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);
const href = (l) => (/^https?:\/\//.test(l) ? l : `https://${l}`);

// Project cards: details stay hidden until the card is clicked, then expand with an animation.
export default function ProjectList({ projects }) {
  const [openId, setOpenId] = useState(null);
  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <div className="projects">
      {projects.map((pr, i) => {
        const open = openId === pr.id;
        return (
          <article
            key={pr.id}
            className="card project reveal"
            data-open={open}
            onClick={(e) => {
              if (e.target.closest("a")) return;
              toggle(pr.id);
            }}
          >
            <div className="idx gtext">{String(i + 1).padStart(2, "0")}</div>
            <div>
              <div
                className="proj-head"
                role="button"
                tabIndex={0}
                aria-expanded={open}
                aria-controls={`proj-${pr.id}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(pr.id);
                  }
                }}
              >
                <div>
                  {pr.kind && <div className="kind">{pr.kind}</div>}
                  <h3>{pr.title}</h3>
                  <p className="role">{pr.role}</p>
                </div>
                <span className="chev" aria-hidden="true">
                  <span className="chev-label">{open ? "Hide" : "View details"}</span>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                </span>
              </div>

              <div id={`proj-${pr.id}`} className="proj-body" inert={!open}>
                <div className="proj-inner">
                  <ul>{lines(pr.bullets).map((b, j) => <li key={j} style={{ "--d": `${j * 70 + 120}ms` }}>{b}</li>)}</ul>
                  <div className="chips">{split(pr.stack).map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                  {pr.link && <a className="visit gtext" href={href(pr.link)} target="_blank" rel="noopener noreferrer">{pr.link} <span>→</span></a>}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
