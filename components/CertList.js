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
      <div className="certs-scroll" tabIndex={0} aria-label="Certifications, scrollable">
        <div className="cert-gallery" aria-label="Certifications">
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
            <div key={c.id} className={`cert-folder reveal${clickable ? " clickable" : ""}`} {...props}>
              <span className="cert-tab">
                <span className="cert-date">{c.date}</span>
              </span>
              <div className="cert-pocket">
                <span className="cert-sheet s1" aria-hidden="true" />
                <span className="cert-sheet s2" aria-hidden="true" />
                <div className="cert-preview">
                  {c.file ? (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/certificates/${c.file}.jpg`} alt="" loading="lazy" decoding="async" />
                      <span className="cert-zoom" aria-hidden="true">Preview ↗</span>
                    </>
                  ) : (
                    <span className="cert-preview-empty" aria-hidden="true">No preview</span>
                  )}
                </div>
              </div>
              <div className="cert-info">
                <h3>{c.name}</h3>
                <p>{c.issuer}</p>
                <div className="cert-foot">
                  <span className={`tag ${c.status === "Awarded" ? "" : "done"}`}>{c.status}</span>
                  {clickable && <span className="view">View certificate</span>}
                </div>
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
