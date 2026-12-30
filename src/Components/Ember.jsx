import { CaseHero, Decisions, NextCase, Pipeline, SecHead } from "./CaseParts";
import { PhoneScreens, ScreenGallery } from "./Screens";
import { SCREENS } from "../data/site";

const JOURNEY = [
  ["Scan", "A permanent QR code on every table"],
  ["Verify", "Mobile OTP, then a fresh hashed token for this visit"],
  ["Order", "Live menu with variants and \"not available\""],
  ["Cook", "Kitchen display, plus a thermal ticket as backup"],
  ["Track", "Accepted → Preparing → Ready → Served"],
  ["Pay", "Razorpay, UPI QR or counter; GST invoice PDF"],
];

const DECISIONS = [
  ["A tenant filter nobody can forget", "The restaurant is resolved from the hostname and held in AsyncLocalStorage. A Mongoose plugin adds the restaurant ID to every query, and an isolation test fails the build if any model isn't covered."],
  ["Every payment confirmed three ways", "Signature check, webhook, and a check every five minutes. Idempotency keys on placing orders and starting payments mean a double tap never charges twice. Overpayments are refunded automatically."],
  ["Live, even when the Wi-Fi isn't", "Sockets reconnect with backoff from 1 s to 30 s and renew the session. The guest app caches the menu for offline use and stays within a 225 KB first load; the menu is usable in 1.37 s on 4G."],
  ["Designed for how restaurants get gamed", "Ten misuse controls, including approval of each table's first order, a \"Not us?\" alert, pay-first takeaway and a manager PIN above discount limits. The design covers 134 edge cases."],
];

export default function Ember({ go }) {
  return (
    <div className="is-ember-scope">
      <CaseHero
        go={go}
        tone="ember"
        eyebrow="Case study · Project Ember · SaaS · Hospitality"
        title={
          <>
            From table QR to kitchen screen <span className="serif">in under a second</span>
          </>
        }
        lede="A multi-restaurant platform for QR table ordering, kitchen display, POS billing, GST invoicing and restaurant websites. I designed and built it from the API to the thermal printer."
        meta={[
          ["My role", "Lead developer, 453 of 455 commits"],
          ["Scope", "API, web app (PWA), websites, print agent"],
          ["Year", "2026"],
          ["Status", "In UAT with CI/CD, built for a pilot launch"],
        ]}
      />
      <div className="wrap case-body stack-lg">
        <section aria-label="Screens">
          <SecHead eyebrow="Real screens · demo restaurant data" title="The staff side" />
          <ScreenGallery items={SCREENS.ember} />
        </section>

        <section aria-label="Phone screens">
          <SecHead eyebrow="On the guest's phone" title="No app to install" />
          <PhoneScreens items={SCREENS.emberPhone} />
        </section>

        <div className="split">
          <div>
            <p className="eyebrow">The problem</p>
            <h2>Orders get lost between the table, the kitchen and the counter</h2>
          </div>
          <div className="prose">
            <p>
              A busy restaurant loses money in small ways: a waiter forgets an order, a table walks out, a UPI payment
              goes unchecked, the kitchen guesses which ticket came first. Guests won&apos;t install an app to order a dal.
            </p>
            <p>
              The goal was ordering from a phone with no install, a kitchen that sees each order the moment it&apos;s
              placed, and billing that always adds up, served to many restaurants from one codebase.
            </p>
          </div>
        </div>

        <section>
          <SecHead eyebrow="The guest's evening" title="Six steps from scan to invoice" />
          <ol className="journey">
            {JOURNEY.map(([t, d]) => (
              <li key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <SecHead eyebrow="Architecture" title="Built to stay live on a bad network" />
          <Pipeline
            tone="ember"
            label="Request flow: guest and staff apps, then Caddy with HTTPS per restaurant domain, then two API instances, then Redis, then MongoDB replica set"
            nodes={[
              ["Guest PWA + staff", "Next.js 16"],
              ["Caddy", "HTTPS per domain"],
              ["API × 2", "Express 5 · tenant plugin", "is-ember"],
              ["Redis", "sockets · rate limits", "is-ember"],
              ["MongoDB", "replica set · 42 models", "solid"],
            ]}
            notes={[
              ["Workers", "BullMQ: notifications, documents, payments, domains, scheduled"],
              ["Print agent", "Socket.IO → ESC/POS printer"],
              ["Deploy", "zero-downtime PM2 reloads, rollback folders"],
            ]}
          />
        </section>

        <section>
          <SecHead eyebrow="Decisions that mattered" title="Where the engineering went" />
          <Decisions items={DECISIONS} tone="ember" />
        </section>

        <div className="tiles">
          <div><b>2,900+</b><span>tests across API, app, websites and printer</span></div>
          <div><b>90%</b><span>per-file coverage gate; 100% on money code</span></div>
          <div><b>215</b><span>OpenAPI operations, types generated for the UI</span></div>
          <div><b>7</b><span>roles, from guest to platform admin</span></div>
        </div>

        <div className="split">
          <div>
            <p className="eyebrow">Screens I built</p>
            <h2>One platform, a screen for every role</h2>
          </div>
          <ul className="ticks is-ember" style={{ fontSize: 16.5 }}>
            <li><span><b>Guest:</b> menu, cart, live tracking, join a table by code, split bill, invoice</span></li>
            <li><span><b>Waiter &amp; kitchen:</b> approval queue, kitchen display, item availability, pickup TV</span></li>
            <li><span><b>Cashier:</b> bills, cash with change, UPI QR for the exact bill, day-end close</span></li>
            <li><span><b>Owner:</b> dashboard, menu import, QR card PDFs, roles, coupons, refunds, website editor</span></li>
          </ul>
        </div>

        <NextCase label="Previous case study" title="Project Atlas: School & College ERP" onClick={() => go("atlas")} />
      </div>
    </div>
  );
}
