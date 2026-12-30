import { useEffect, useRef, useState } from "react";
import { NAV, NAV_OF, PROFILE } from "../data/site";
import { ArrowRight, Close } from "./Icons";

const SUB = {
  home: "Overview and selected work",
  work: "Project Atlas and Project Ember",
  about: "Experience, education, résumé",
  freelance: "Services for your product",
  contact: "Roles and project briefs",
};

/** Phone navigation: a hamburger on the right opens a sheet that slides in from the right. */
export default function MobileMenu({ view, go }) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const dlg = useRef(null);
  const btn = useRef(null);

  useEffect(() => {
    const d = dlg.current;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    }
  }, [open]);

  const finish = () => {
    dlg.current?.close();
    document.documentElement.style.overflow = "";
    setClosing(false);
    setOpen(false);
    btn.current?.focus();
  };
  const close = () => {
    if (!open || closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    setClosing(true);
    setTimeout(finish, 240);
  };

  // Leaving phone width with the sheet open: close it.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const onChange = (e) => e.matches && open && finish();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  });

  const pick = (id) => {
    go(id);
    close();
  };

  return (
    <>
      <button
        ref={btn}
        type="button"
        className="menu-btn"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <dialog
        ref={dlg}
        id="mobile-menu"
        className={`drawer${closing ? " is-closing" : ""}`}
        aria-label="Menu"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => e.target === dlg.current && close()}
      >
        <div className="drawer-inner">
          <div className="drawer-head">
            <span className="status">
              <span className="dot" aria-hidden="true" />
              Open to full-time roles
            </span>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close menu">
              <Close />
            </button>
          </div>

          <nav aria-label="Sections">
            <ul className="drawer-nav">
              {NAV.map((n, i) => {
                const current = NAV_OF[view] === n.id;
                return (
                  <li key={n.id} style={{ "--i": i }}>
                    <button
                      type="button"
                      className={`drawer-link${n.accent ? " accent" : ""}`}
                      aria-current={current ? "page" : undefined}
                      onClick={() => pick(n.id)}
                    >
                      <span className="mono drawer-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="drawer-label">
                        <b>{n.label}</b>
                        <small>{SUB[n.id]}</small>
                      </span>
                      <ArrowRight />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="drawer-foot">
            <a className="btn btn-primary" href={PROFILE.cvUrl} target="_blank" rel="noreferrer">
              Résumé (PDF) ↗
            </a>
            <p className="mono drawer-mail">{PROFILE.email}</p>
            <div className="drawer-social">
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
