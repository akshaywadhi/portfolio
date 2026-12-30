import { useState } from "react";
import { SCREENS } from "../data/site";

const FILTERS = [
  { id: "all", label: "All work" },
  { id: "atlas", label: "Atlas · School ERP" },
  { id: "ember", label: "Ember · Restaurant POS" },
];

function Thumbs({ items }) {
  return (
    <div className="group-thumbs" aria-hidden="true">
      {items.slice(0, 3).map((s) => (
        <img key={s.src} src={s.src} alt="" width={s.w} height={s.h} loading="lazy" />
      ))}
    </div>
  );
}

export default function Work({ go }) {
  const [filter, setFilter] = useState("all");
  const nav = (id) => (e) => {
    e.preventDefault();
    go(id);
  };
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">Work · 2025 – 2026</p>
        <h1 className="view-title" tabIndex={-1}>
          Two platforms, six codebases, <span className="serif">one engineer</span> behind most of them.
        </h1>
        <p className="lede">
          Both are commercial products, so they appear under codenames. Each is broken down into the parts I built,
          and each has a full case study with screenshots.
        </p>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="filter"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="wrap groups">
        <div className="group" hidden={filter === "ember"}>
          <a className="group-head" href="#atlas" onClick={nav("atlas")}>
            <div>
              <p className="eyebrow v">Project Atlas · Live in production</p>
              <h2>School &amp; College ERP</h2>
              <p>18 modules, from admission to payroll, for many institutes on one codebase. Top contributor in a team of four.</p>
              <Thumbs items={SCREENS.atlas} />
            </div>
            <span className="more">Case study →</span>
          </a>
          <div className="g2">
            <div className="panel spot">
              <div className="panel-top"><h3>Web app</h3><span className="share">~42% of commits · most of any author</span></div>
              <p>Role dashboards for admin, teacher, finance, driver, student and parent. The notification system, session logic, student activity log, attendance reports and salary slips.</p>
              <p className="stackline">React 19 · TypeScript · Vite · Mantine · Redux Toolkit · TanStack Query · Recharts · pdfmake · ExcelJS</p>
            </div>
            <div className="panel spot">
              <div className="panel-top"><h3>REST API</h3><span className="share">~36% of commits · most of any author</span></div>
              <p>Tenant resolution by subdomain, permission middleware, JWT with refresh cookies, OTP password reset, cron alerts, and the move to private S3 storage.</p>
              <p className="stackline">Node.js · Express 5 · MongoDB · Mongoose · node-cron · Multer · Nodemailer</p>
            </div>
          </div>
        </div>

        <div className="group" hidden={filter === "atlas"}>
          <a className="group-head is-ember" href="#ember" onClick={nav("ember")}>
            <div>
              <p className="eyebrow e">Project Ember · Lead developer</p>
              <h2>Restaurant POS &amp; QR Ordering</h2>
              <p>Table QR ordering, a kitchen display, POS billing and restaurant websites for many restaurants. 453 of its 455 commits are mine.</p>
              <Thumbs items={SCREENS.ember} />
            </div>
            <span className="more">Case study →</span>
          </a>
          <div className="g2">
            <div className="panel spot is-ember">
              <h3>TypeScript API</h3>
              <p>215 OpenAPI operations, 42 models and 48 migrations, covering realtime events, payments and five job queues.</p>
              <p className="stackline">Express 5 · Mongoose 9 · Redis · BullMQ · Socket.IO · Zod · Razorpay</p>
            </div>
            <div className="panel spot is-ember">
              <h3>Guest &amp; staff app</h3>
              <p>112 routes covering guest, waiter, kitchen, cashier, manager and owner screens. Installable, and it works offline.</p>
              <p className="stackline">Next.js 16 · React 19 · Mantine 9 · TanStack Query · Serwist</p>
            </div>
            <div className="panel spot is-ember">
              <h3>Restaurant websites</h3>
              <p>One server answers every restaurant&apos;s domain. Five templates, SEO with JSON-LD, and a static mode that stays up if the API goes down.</p>
              <p className="stackline">Next.js · Server Components · Caddy</p>
            </div>
            <div className="panel spot is-ember">
              <h3>Print agent</h3>
              <p>A Windows app with its own installer. It prints kitchen tickets and receipts on 58/80 mm thermal printers.</p>
              <p className="stackline">Node single executable · ESC/POS · Inno Setup</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
