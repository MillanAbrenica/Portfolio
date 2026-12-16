"use client";
import { useRef, useState } from "react";

// Certificates list. Clicking one opens its certificate in a popup.
export default function CertList({ certs }) {
  const dlg = useRef(null);
  const [open, setOpen] = useState(null);

  const show = (c) => {
    setOpen(c);
    dlg.current?.showModal();
  };
  const close = () => {
    const d = dlg.current;
    if (!d || !d.open || d.classList.contains("closing")) return;
    d.classList.add("closing");
    setTimeout(() => {
      d.classList.remove("closing");
      d.close();
    }, 220);
  };

  return (
    <>
      <div className="timeline-scroll" tabIndex={0} aria-label="Certifications list, scrollable">
        <div className="timeline">
          {certs.map((c) => {
            const clickable = Boolean(c.file);
            const props = clickable
              ? {
                  role: "button",
                  tabIndex: 0,
                  "aria-label": `View certificate: ${c.name}`,
                  onClick: () => show(c),
                  onKeyDown: (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      show(c);
                    }
                  },
                }
              : {};
            return (
              <div key={c.id} className={`card cert reveal${clickable ? " clickable" : ""}`} {...props}>
                <i className="node" aria-hidden="true" />
                <div className="cert-main">
                  <h3>{c.name}</h3>
                  <p>{c.issuer}</p>
                  {clickable && <span className="view">View certificate</span>}
                </div>
                <div className="cert-meta">
                  <span className="cert-date">{c.date}</span>
                  <span className={`tag ${c.status === "Awarded" ? "" : "done"}`}>{c.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dlg}
        className="cert-modal"
        onClose={() => setOpen(null)}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === dlg.current && close()}
      >
        {open && (
          <div className="cert-modal-body">
            <div className="cert-modal-head">
              <div>
                <strong>{open.name}</strong>
                <small>{open.issuer} · {open.date}</small>
              </div>
              <button type="button" className="cert-close" onClick={close} aria-label="Close">✕</button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/certificates/${open.file}.jpg`} alt={`Certificate: ${open.name}`} />
            <a className="btn" href={`/certificates/${open.file}.pdf`} target="_blank" rel="noopener noreferrer">Open PDF</a>
          </div>
        )}
      </dialog>
    </>
  );
}
