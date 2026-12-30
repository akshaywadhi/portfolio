import { SecHead } from "./CaseParts";
import { Chart, Monitor, Qr, Shield } from "./Icons";

const SERVICES = [
  [Monitor, "", "SaaS products & MVPs", "Multi-tenant from the first commit, with auth, roles and billing ready, so a pilot can grow into a product without a rewrite."],
  [Chart, "", "ERPs & admin dashboards", "Role-based panels, reports, and PDF/Excel exports for schools, clinics, shops and back offices."],
  [Qr, "is-ember", "Ordering, billing & payments", "QR ordering, POS, GST invoices, and Razorpay/UPI payments that reconcile, including webhooks and refunds."],
  [Shield, "is-ember", "APIs, tests & rescue work", "REST APIs with OpenAPI docs, test suites for code that has none, and fixes for apps that fall over under real use."],
];

const STEPS = [
  ["Discovery call", "We go through the problem, the users and the must-haves."],
  ["Scope & fixed quote", "A written plan with screens, milestones and a price."],
  ["Weekly demos", "A staging link from week one; tests written alongside features."],
  ["Launch & hand-over", "Deployment, docs and a support window."],
];

const FAQ = [
  ["Who owns the code?", "You do. The repository, hosting and third-party accounts are set up in your name from the start."],
  ["Can you work on an existing codebase?", "Yes. I usually start by adding tests around the parts that break, then fix and extend from there."],
  ["How do you price work?", "Fixed quotes for scoped projects, after the discovery call. Ongoing work can run as a monthly retainer."],
  ["When are you available?", "I work in Indian Standard Time and reply to new enquiries within two working days."],
];

export default function Freelance({ go }) {
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow e">Freelance · alongside my full-time work</p>
        <h1 className="view-title" tabIndex={-1}>
          The same engineering, <span className="serif e">for your product</span>.
        </h1>
        <p className="lede">
          I take a small number of freelance projects at a time, so each one gets real attention. These are the things
          I&apos;ve already built in production.
        </p>
      </div>
      <div className="wrap stack-lg" style={{ paddingBottom: "var(--sec-y)" }}>
        <div className="g2">
          {SERVICES.map(([Icon, tone, title, body]) => (
            <div key={title} className={`panel spot ${tone}`}>
              <span className={`ico ${tone}`}><Icon /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>

        <section>
          <SecHead eyebrow="How a project runs" title="You see working software every week" />
          <ol className="process">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <SecHead eyebrow="Questions" title="Before you write" />
          {FAQ.map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <div className="cta-row">
          <button className="btn btn-primary" type="button" onClick={() => go("contact")}>
            Send a project brief →
          </button>
        </div>
      </div>
    </>
  );
}
