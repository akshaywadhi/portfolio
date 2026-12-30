import { useCallback, useEffect, useRef, useState } from "react";
import { NAV, NAV_OF, PROFILE, VIEWS } from "./data/site";
import Home from "./Components/Home";
import Work from "./Components/Work";
import Atlas from "./Components/Atlas";
import Ember from "./Components/Ember";
import About from "./Components/About";
import Freelance from "./Components/Freelance";
import Contact from "./Components/Contact";
import MobileMenu from "./Components/MobileMenu";
import Before from "./Components/showcase/Before";
import Audit from "./Components/showcase/Audit";

// `npm run build:showcase` adds the Before/After switch and the audit of the old site.
const SHOWCASE = import.meta.env.VITE_SHOWCASE === "true";

const viewFromHash = () => {
  const h = window.location.hash.replace("#", "");
  return VIEWS.includes(h) ? h : "home";
};

function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest?.(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
}

export default function App() {
  const [view, setView] = useState(viewFromHash);
  const [before, setBefore] = useState(SHOWCASE && window.location.hash === "#before");
  const [audit, setAudit] = useState({ open: false, focus: null });
  const mainRef = useRef(null);
  const firstRender = useRef(true);
  useSpotlight();

  const go = useCallback((next) => {
    setBefore(false);
    setView(next);
    const url = next === "home" ? window.location.pathname + window.location.search : `#${next}`;
    try {
      window.history.pushState(null, "", url);
    } catch {
      /* sandboxed frames may refuse history changes */
    }
  }, []);

  useEffect(() => {
    const onPop = () => setView(viewFromHash());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    mainRef.current?.querySelector(".view-title")?.focus({ preventScroll: true });
  }, [view, before]);

  useEffect(() => {
    const titles = {
      home: "Akshay Wadhi | Full-stack engineer",
      work: "Work | Akshay Wadhi",
      atlas: "Project Atlas: School & College ERP | Akshay Wadhi",
      ember: "Project Ember: Restaurant POS | Akshay Wadhi",
      about: "About | Akshay Wadhi",
      freelance: "Freelance | Akshay Wadhi",
      contact: "Contact | Akshay Wadhi",
    };
    if (!SHOWCASE) document.title = titles[view];
  }, [view]);

  const pages = { home: Home, work: Work, atlas: Atlas, ember: Ember, about: About, freelance: Freelance, contact: Contact };
  const Page = pages[view];

  return (
    <div className={SHOWCASE ? "has-switch" : undefined}>
      {before ? (
        <Before onPin={(n) => setAudit({ open: true, focus: n })} />
      ) : (
        <>
          <a className="btn btn-primary skip" href="#main">
            Skip to content
          </a>
          <header className="top">
            <div className="wrap top-row">
              <button className="brand" type="button" onClick={() => go("home")} aria-label="Akshay Wadhi, home">
                <span className="mark" aria-hidden="true">a</span>
                <b>Akshay Wadhi</b>
              </button>
              <nav className="tabs" aria-label="Sections">
                {NAV.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    className={`tab${n.accent ? " accent" : ""}`}
                    aria-current={NAV_OF[view] === n.id ? "page" : undefined}
                    onClick={() => go(n.id)}
                  >
                    {n.label}
                  </button>
                ))}
              </nav>
              <span className="status top-status">
                <span className="dot" aria-hidden="true" />
                <span className="status-text">Open to full-time roles</span>
              </span>
              <MobileMenu view={view} go={go} />
            </div>
          </header>

          <main id="main" ref={mainRef}>
            <div key={view} className="view enter">
              <Page go={go} active={view === "home"} />
            </div>
          </main>

          <footer className="foot">
            <div className="wrap">
              <span>© 2026 Akshay Wadhi · Wardha, Maharashtra</span>
              <nav aria-label="Elsewhere">
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={PROFILE.cvUrl} target="_blank" rel="noreferrer">Résumé</a>
              </nav>
            </div>
          </footer>
        </>
      )}

      {SHOWCASE && (
        <>
          <div className="switch" role="group" aria-label="Compare versions">
            <button className="sw" type="button" aria-pressed={before} onClick={() => setBefore(true)}>Before</button>
            <button className="sw" type="button" aria-pressed={!before} onClick={() => setBefore(false)}>After</button>
            <button className="sw why" type="button" onClick={() => setAudit({ open: true, focus: null })}>What changed</button>
          </div>
          <Audit open={audit.open} focus={audit.focus} onClose={() => setAudit({ open: false, focus: null })} />
        </>
      )}
    </div>
  );
}
