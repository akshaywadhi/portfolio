import { useState } from "react";
import { PROFILE } from "../data/site";

const TYPES = ["SaaS / MVP", "ERP or dashboard", "Ordering & payments", "API or tests", "Something else"];
const TIMELINES = ["Flexible", "Within a month", "1–3 months", "3+ months"];
// The showcase runs in a sandbox that can't reach the form service, so it goes straight to the email options.
const SHOWCASE = import.meta.env.VITE_SHOWCASE === "true";
// Web3Forms sends to the address the access key was created for. Set VITE_WEB3FORMS_KEY to override.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || PROFILE.web3formsKey;
const TIMEOUT_MS = 15000;

class SendError extends Error {
  constructor(message, retryable) {
    super(message);
    this.retryable = retryable;
  }
}

async function postToWeb3Forms(payload) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...payload }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success !== true) throw new SendError(data.message || `HTTP ${res.status}`, res.status >= 500);
  } catch (err) {
    if (err instanceof SendError) throw err;
    // Network failure, timeout, or a blocker cancelling the request.
    throw new SendError(err.name === "AbortError" ? "timed out" : "network", true);
  } finally {
    clearTimeout(timer);
  }
}

async function sendBrief(payload) {
  try {
    await postToWeb3Forms(payload);
  } catch (err) {
    if (!err.retryable) throw err;
    await new Promise((r) => setTimeout(r, 1200));
    await postToWeb3Forms(payload);
  }
}

function Spinner() {
  return <span className="spinner" aria-hidden="true" />;
}

function useCopy() {
  const [copied, setCopied] = useState(null);
  const copy = async (key, text, el) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
    } catch {
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
      setCopied(`${key}:select`);
    }
    setTimeout(() => setCopied(null), 1800);
  };
  return [copied, copy];
}

function CopyRow({ text }) {
  const [copied, copy] = useCopy();
  return (
    <div className="copyrow">
      <span>{text}</span>
      <button className="copy" type="button" onClick={(e) => copy("row", text, e.currentTarget.previousElementSibling)}>
        {copied === "row" ? "Copied" : copied ? "Press Ctrl+C" : "Copy"}
      </button>
    </div>
  );
}

/** Shown when the form can't be sent from this browser: every option still reaches the inbox. */
function EmailOptions({ brief, subject, reason, onEdit }) {
  const [copied, copy] = useCopy();
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
  const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
  return (
    <div className="form" role="status">
      <p className="notice">{reason} Your message is saved below. Send it with one of these, and it reaches me directly.</p>
      <pre className="brief" id="brief-text">{brief}</pre>
      <div className="cta-row">
        <a className="btn btn-primary" href={gmail} target="_blank" rel="noreferrer">Open in Gmail ↗</a>
        <a className="btn btn-ghost" href={mailto}>Email app</a>
        <button className="btn btn-ghost" type="button" onClick={() => copy("brief", brief, document.getElementById("brief-text"))}>
          {copied === "brief" ? "Copied" : copied ? "Press Ctrl+C" : "Copy message"}
        </button>
      </div>
      <p className="hint">
        Or write to <b className="mono">{PROFILE.email}</b>.{" "}
        <button className="link" type="button" onClick={onEdit}>Edit message</button>
      </p>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", timeline: TIMELINES[0], message: "", botcheck: false });
  const [types, setTypes] = useState([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | fallback
  const [reason, setReason] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const toggle = (t) => setTypes((ts) => (ts.includes(t) ? ts.filter((x) => x !== t) : [...ts, t]));
  const needs = types.join(", ") || "Not specified";
  const subject = `Project brief from ${form.name.trim() || "your website"}`;
  const brief = `Hi Akshay,\n\n${form.message.trim()}\n\nNeeds: ${needs}\nTimeline: ${form.timeline}\n\n${form.name.trim()}\n${form.email.trim()}`;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!form.name.trim()) return setError("Add your name so I know who to reply to.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Enter an email address like name@company.com.");
    if (form.message.trim().length < 20) return setError("Tell me a little more about the project (a sentence or two).");
    setError("");
    if (SHOWCASE) {
      setReason("This preview can't send messages.");
      setStatus("fallback");
      return;
    }
    setStatus("sending");
    try {
      await sendBrief({
        subject,
        from_name: "akshaywadhi.in",
        name: form.name.trim(),
        email: form.email.trim(),
        needs,
        timeline: form.timeline,
        message: form.message.trim(),
        botcheck: form.botcheck,
      });
      setStatus("sent");
    } catch (err) {
      setReason(
        err.message === "network" || err.message === "timed out"
          ? "The form couldn't reach the mail service from this browser (an ad blocker or the network may be stopping it)."
          : "The mail service didn't accept the message.",
      );
      setStatus("fallback");
    }
  };

  const sending = status === "sending";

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
            <div className="sent" role="status">
              <span className="sent-mark" aria-hidden="true">✓</span>
              <p>
                Thanks, {form.name.trim().split(" ")[0]}. Your brief is in my inbox, and I&apos;ll reply to{" "}
                <b>{form.email.trim()}</b> within two working days.
              </p>
            </div>
          ) : status === "fallback" ? (
            <EmailOptions brief={brief} subject={subject} reason={reason} onEdit={() => setStatus("idle")} />
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate aria-busy={sending}>
              <div className="field">
                <label htmlFor="f-name">Your name</label>
                <input id="f-name" className="input" type="text" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Priya Sharma" disabled={sending} />
              </div>
              <div className="field">
                <label htmlFor="f-email">Email</label>
                <input id="f-email" className="input" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="priya@company.in" disabled={sending} />
              </div>
              <fieldset className="field" disabled={sending}>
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
                <select id="f-time" className="input" value={form.timeline} onChange={set("timeline")} disabled={sending}>
                  {TIMELINES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-msg">What are you building?</label>
                <textarea id="f-msg" className="input" value={form.message} onChange={set("message")} placeholder="Who it's for, what it should do, and anything already built." disabled={sending} />
              </div>
              {/* Spam trap: people never see or tick this. */}
              <input
                type="checkbox"
                name="botcheck"
                className="trap"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                checked={form.botcheck}
                onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked }))}
              />
              <p className="err" role="alert">{error}</p>
              <button className="btn btn-primary" type="submit" style={{ alignSelf: "flex-start" }} disabled={sending}>
                {sending ? (
                  <>
                    <Spinner /> Sending…
                  </>
                ) : (
                  "Send brief"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
