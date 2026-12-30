import { useState } from "react";
import useWeb3Forms from "@web3forms/react";
import { PROFILE } from "../data/site";

const TYPES = ["SaaS / MVP", "ERP or dashboard", "Ordering & payments", "API or tests", "Something else"];
const TIMELINES = ["Flexible", "Within a month", "1–3 months", "3+ months"];
// The showcase build runs in a sandbox that can't send mail, so it prepares the brief instead.
const SHOWCASE = import.meta.env.VITE_SHOWCASE === "true";

function CopyRow({ text }) {
  const [label, setLabel] = useState("Copy");
  const copy = async (e) => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch {
      const span = e.currentTarget.previousElementSibling;
      const range = document.createRange();
      range.selectNodeContents(span);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      setLabel("Press Ctrl+C");
    }
    setTimeout(() => setLabel("Copy"), 1800);
  };
  return (
    <div className="copyrow">
      <span>{text}</span>
      <button className="copy" type="button" onClick={copy}>
        {label}
      </button>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", timeline: TIMELINES[0], message: "" });
  const [types, setTypes] = useState([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | brief
  const [brief, setBrief] = useState("");

  const { submit } = useWeb3Forms({
    access_key: PROFILE.web3formsKey,
    settings: { from_name: "Project brief on akshaywadhi.in", subject: "New project brief from your website" },
    onSuccess: () => setStatus("sent"),
    onError: () => {
      setStatus("idle");
      setError(`The message didn't send. Email me directly at ${PROFILE.email}.`);
    },
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const toggle = (t) => setTypes((ts) => (ts.includes(t) ? ts.filter((x) => x !== t) : [...ts, t]));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Add your name so I know who to reply to.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Enter an email address like name@company.com.");
    if (form.message.trim().length < 20) return setError("Tell me a little more about the project (a sentence or two).");
    setError("");
    const needs = types.join(", ") || "Not specified";
    if (SHOWCASE) {
      setBrief(
        `Project brief for Akshay Wadhi\n\nName: ${form.name}\nEmail: ${form.email}\nNeeds: ${needs}\nTimeline: ${form.timeline}\n\n${form.message}`,
      );
      setStatus("brief");
      return;
    }
    setStatus("sending");
    submit({ name: form.name, email: form.email, needs, timeline: form.timeline, message: form.message });
  };

  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">Contact</p>
        <h1 className="view-title" tabIndex={-1}>
          Let&apos;s <span className="serif v">talk</span>.
        </h1>
        <p className="lede">Hiring for a full-time role, or need a project built? Pick the path that fits.</p>
      </div>
      <div className="wrap paths">
        <div className="panel" style={{ gap: 16 }}>
          <p className="eyebrow v">For teams &amp; recruiters</p>
          <h3 className="big">Hiring a full-stack engineer?</h3>
          <p>I&apos;m open to full-time roles on product teams building SaaS. Email is fastest.</p>
          <CopyRow text={PROFILE.email} />
          <CopyRow text={PROFILE.phone} />
          <div className="cta-row">
            <a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className="btn btn-ghost" href={PROFILE.cvUrl} target="_blank" rel="noreferrer">Résumé ↗</a>
          </div>
        </div>

        <div className="panel" style={{ gap: 16 }}>
          <p className="eyebrow e">For freelance projects</p>
          <h3 className="big">Tell me about the project</h3>
          {status === "sent" ? (
            <p className="ok-msg" role="status">Thanks, {form.name.split(" ")[0]}. Your brief is in my inbox, and I&apos;ll reply within two working days.</p>
          ) : status === "brief" ? (
            <div className="form" role="status">
              <p style={{ color: "var(--fg-2)" }}>
                Your brief is ready. Copy it and email it to <b className="mono">{PROFILE.email}</b>.
              </p>
              <pre className="brief">{brief}</pre>
              <div className="cta-row">
                <button className="btn btn-ghost" type="button" onClick={() => setStatus("idle")}>Edit</button>
              </div>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="f-name">Your name</label>
                <input id="f-name" className="input" type="text" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Priya Sharma" />
              </div>
              <div className="field">
                <label htmlFor="f-email">Email</label>
                <input id="f-email" className="input" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="priya@company.in" />
              </div>
              <fieldset className="field">
                <legend>What do you need?</legend>
                <div className="opts" style={{ marginTop: 8 }}>
                  {TYPES.map((t) => (
                    <button key={t} type="button" className="opt" aria-pressed={types.includes(t)} onClick={() => toggle(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="field">
                <label htmlFor="f-time">Timeline</label>
                <select id="f-time" className="input" value={form.timeline} onChange={set("timeline")}>
                  {TIMELINES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-msg">What are you building?</label>
                <textarea id="f-msg" className="input" value={form.message} onChange={set("message")} placeholder="Who it's for, what it should do, and anything already built." />
              </div>
              <p className="err" role="alert">{error}</p>
              <button className="btn btn-primary" type="submit" style={{ alignSelf: "flex-start" }} disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : SHOWCASE ? "Prepare my brief" : "Send brief"}
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
