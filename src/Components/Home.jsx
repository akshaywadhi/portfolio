import SystemCanvas from "./SystemCanvas";
import { ArrowRight, Bolt, Shield, Tenants } from "./Icons";
import { PROFILE, PROOF, SCREENS, TICKER } from "../data/site";

const words = [
  ["I engineer", ""],
  ["the", ""],
  ["systems", "serif v"],
  ["real", ""],
  ["businesses", ""],
  ["run on.", "serif e"],
];

function Ticker() {
  const items = TICKER.map(([n, label]) => (
    <span key={label}>
      <b>{n}</b> {label}
    </span>
  ));
  return (
    <div className="ticker" aria-label="Facts from my two platforms">
      <div className="ticker-track">
        {items}
        <span aria-hidden="true" style={{ display: "contents" }}>
          {TICKER.map(([n, label]) => (
            <span key={label}>
              <b>{n}</b> {label}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

export function Proof() {
  return (
    <div className="tiles">
      {PROOF.map((p) => (
        <div key={p.label}>
          <b>
            {p.value}
            {p.suffix && <small>{p.suffix}</small>}
          </b>
          <span>{p.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function Home({ go, active }) {
  const nav = (id) => (e) => {
    e.preventDefault();
    go(id);
  };
  return (
    <>
      <section className="hero" aria-label="Introduction">
        <SystemCanvas active={active} />
        <div className="hero-fade" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="eyebrow">Full-stack engineer · Wardha, India · IST</p>
          <h1 className="view-title" tabIndex={-1}>
            {words.map(([w, cls], i) => (
              <span key={w}>
                <span className={`w ${cls}`} style={{ animationDelay: `${0.05 + i * 0.1}s` }}>
                  {w}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="lede">
            Multi-tenant SaaS for schools, colleges and restaurants: realtime ordering, payments, permissions, and
            the thousands of tests that keep them standing. I work across Node.js, TypeScript, React and Next.js,
            from the database to the thermal printer.
          </p>
          <div className="cta-row">
            <button className="btn btn-primary" type="button" onClick={() => go("work")}>
              Explore my work <ArrowRight />
            </button>
            <a className="btn btn-ghost" href={PROFILE.cvUrl} target="_blank" rel="noreferrer">
              Résumé (PDF) ↗
            </a>
          </div>
          <button className="link" type="button" style={{ alignSelf: "flex-start" }} onClick={() => go("freelance")}>
            Also taking select freelance projects →
          </button>
          <div className="legend" aria-hidden="true">
            <span><i style={{ background: "var(--violet)" }} />Requests from institutes</span>
            <span><i style={{ background: "var(--ember)" }} />Orders from restaurant tables</span>
            <span><i style={{ background: "var(--fg)" }} />One core, every tenant isolated</span>
          </div>
        </div>
      </section>

      <Ticker />

      <section className="wrap sec" aria-label="Proof">
        <Proof />
      </section>

      <section className="wrap sec sec-tight" aria-labelledby="sel-h">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="sel-h">
              Two production platforms, <span className="serif">built end to end</span>
            </h2>
          </div>
          <button className="link" type="button" onClick={() => go("work")}>
            All work →
          </button>
        </div>

        <div className="projects">
          <a className="proj spot" href="#atlas" onClick={nav("atlas")}>
            <div className="proj-body">
              <p className="eyebrow v">Project Atlas · SaaS · Education</p>
              <h3>School &amp; College ERP</h3>
              <p>
                One platform runs admissions, fees, payroll, exams and transport for many institutes. Each
                institute has its own subdomain and branding, and its data is sealed off from every other tenant.
              </p>
              <ul className="ticks is-violet">
                <li>Multi-tenant by subdomain across 18 modules and 61 data models</li>
                <li>Page-level permissions enforced the same way in the UI and the API</li>
                <li>Top contributor in a team of four; live with schools and a college</li>
              </ul>
              <span className="more">
                Read the case study <ArrowRight />
              </span>
            </div>
            <div className="proj-vis is-violet">
              <img
                className="desk"
                src={SCREENS.atlas[0].src}
                alt={SCREENS.atlas[0].alt}
                width={SCREENS.atlas[0].w}
                height={SCREENS.atlas[0].h}
                loading="lazy"
              />
            </div>
          </a>

          <a className="proj spot is-ember" href="#ember" onClick={nav("ember")}>
            <div className="proj-body">
              <p className="eyebrow e">Project Ember · SaaS · Hospitality</p>
              <h3>Restaurant POS &amp; QR Ordering</h3>
              <p>
                Guests scan the table QR, order and pay from their phone, and the kitchen, waiters and cashier see
                every change live. I built it almost single-handedly, from the API to the thermal printer.
              </p>
              <ul className="ticks is-ember">
                <li>Realtime orders over Socket.IO and Redis, with automatic reconnect</li>
                <li>Razorpay and UPI payments, split bills, GST invoices, refunds</li>
                <li>2,900+ tests behind a 90% per-file coverage gate</li>
              </ul>
              <span className="more">
                Read the case study <ArrowRight />
              </span>
            </div>
            <div className="proj-vis is-ember">
              <img
                className="desk"
                src={SCREENS.ember[0].src}
                alt={SCREENS.ember[0].alt}
                width={SCREENS.ember[0].w}
                height={SCREENS.ember[0].h}
                loading="lazy"
              />
              <img
                className="phone-shot"
                src={SCREENS.emberPhone[1].src}
                alt={SCREENS.emberPhone[1].alt}
                width={SCREENS.emberPhone[1].w}
                height={SCREENS.emberPhone[1].h}
                loading="lazy"
              />
            </div>
          </a>
        </div>
      </section>

      <section className="wrap sec sec-tight" aria-labelledby="bring-h">
        <div className="sec-head">
          <div>
            <p className="eyebrow">What I bring to a team</p>
            <h2 id="bring-h">
              The hard parts of SaaS are <span className="serif">my favourite parts</span>
            </h2>
          </div>
        </div>
        <div className="g3">
          <div className="panel spot">
            <span className="ico"><Tenants /></span>
            <h3>Multi-tenant architecture</h3>
            <p>
              Tenants resolved from the hostname, a Mongoose plugin that scopes every query, and a test that fails
              the build if a model escapes it.
            </p>
          </div>
          <div className="panel spot is-ember">
            <span className="ico is-ember"><Bolt /></span>
            <h3>Realtime &amp; money</h3>
            <p>Socket.IO across instances, BullMQ jobs, payments verified three ways, idempotency keys, and amounts kept in paise.</p>
          </div>
          <div className="panel spot">
            <span className="ico"><Shield /></span>
            <h3>Quality you can measure</h3>
            <p>Test-driven delivery with Vitest, MSW and Playwright, coverage gates in CI, and AI-assisted reviews with Claude Code agents.</p>
          </div>
        </div>
      </section>

      <section className="wrap sec sec-tight" aria-labelledby="stack-h">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Stack</p>
            <h2 id="stack-h">Tools I&apos;ve shipped to production</h2>
          </div>
        </div>
        <div className="layers">
          <div className="layer"><span className="eyebrow">Frontend</span><div><b>React 19</b> · <b>Next.js 16</b> (App Router) · TypeScript · Redux Toolkit · TanStack Query · Mantine · Recharts · PWA (Serwist)</div></div>
          <div className="layer"><span className="eyebrow">Backend</span><div><b>Node.js 24</b> · <b>Express 5</b> · Socket.IO · BullMQ · Zod + OpenAPI · JWT · Argon2 · node-cron</div></div>
          <div className="layer"><span className="eyebrow">Data</span><div><b>MongoDB</b> · Mongoose · Atlas · <b>Redis</b> · migrate-mongo · S3 storage</div></div>
          <div className="layer"><span className="eyebrow">Quality &amp; ops</span><div><b>Vitest</b> · Testing Library · MSW · <b>Playwright</b> · k6 · GitHub Actions · PM2 · Caddy · Sentry</div></div>
          <div className="layer"><span className="eyebrow">Integrations</span><div><b>Razorpay</b> · UPI QR · GST invoicing · pdfmake · ExcelJS · ESC/POS thermal printing</div></div>
        </div>
      </section>

      <section className="band sec" aria-labelledby="close-h">
        <div className="wrap">
          <p className="eyebrow">Next step</p>
          <h2 id="close-h">
            Building something that <span className="serif v">has to work</span>? Let&apos;s talk.
          </h2>
          <div className="cta-row">
            <button className="btn btn-primary" type="button" onClick={() => go("contact")}>
              Get in touch
            </button>
            <button className="btn btn-ghost" type="button" onClick={() => go("about")}>
              Experience &amp; résumé
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
