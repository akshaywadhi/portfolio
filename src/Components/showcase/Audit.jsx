import { useEffect, useRef } from "react";
import { Close } from "../Icons";

const ITEMS = [
  ["Seven anchor links on one long page", "There's no link you can send someone for a single project.", "Real tabs, plus a dedicated page with screenshots for each case study."],
  ["\"Open to opportunities\"", "It doesn't say what kind of opportunity.", "\"Open to full-time roles\", with freelance as its own tab."],
  ["A typewriter job title as the headline", "It names a job title instead of what you deliver, and makes visitors wait to read it.", "A static headline about the systems you build."],
  ["Cartoon avatar and purple glow", "Reads as a template, and costs trust with clients and hiring managers.", "The hero shows your systems, animated live; real product screenshots carry the work."],
  ["Stats that undersell you", "\"1 Production SaaS\" and \"10+ modules\", when you've built two platforms across six codebases.", "Numbers checked against the code: 2,900+ tests, 453/455 commits."],
  ["Skill percentage bars", "\"TypeScript 75%\" means nothing to a reader and invites doubt.", "The stack grouped by layer, every tool one you've shipped to production."],
  ["Your biggest build is missing", "The restaurant platform isn't listed, and the portfolio counts as a \"project\".", "Two full case studies with real screens, architecture, decisions and quality."],
  ["One call to action for three audiences", "\"Full-time roles, internships, and freelance\" pulls in three directions at once.", "Your work comes first; freelance sits in its own tab."],
];

export default function Audit({ open, focus, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dlg = ref.current;
    if (open && !dlg.open) dlg.showModal?.();
    if (!open && dlg.open) dlg.close();
    if (open && focus) dlg.querySelector(`[data-a="${focus}"]`)?.scrollIntoView({ block: "center" });
  }, [open, focus]);
  return (
    <dialog ref={ref} className="audit-dlg" aria-labelledby="audit-h" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="dlg">
        <div className="dlg-head">
          <div>
            <p className="eyebrow">Audit of the current site</p>
            <h2 id="audit-h">Eight things that held your work back</h2>
          </div>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Close">
            <Close />
          </button>
        </div>
        <ol className="audit">
          {ITEMS.map(([title, was, now], i) => (
            <li key={title} data-a={i + 1} className={focus === i + 1 ? "hl" : undefined}>
              <span className="pn">{i + 1}</span>
              <div>
                <b>{title}</b>
                <span className="was">{was}</span>
                <span className="now">{now}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </dialog>
  );
}
