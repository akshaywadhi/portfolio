import { CaseHero, Decisions, NextCase, Pipeline, SecHead } from "./CaseParts";
import { ScreenGallery } from "./Screens";
import { SCREENS } from "../data/site";

const MODULES = [
  ["Admissions & students", "Step-by-step admission with drafts, bulk Excel import, session promotion, activity log"],
  ["Attendance & leave", "Student and staff registers, day-wise and individual reports, leave approvals"],
  ["Academics & exams", "Timetable clash checks, homework, date sheets, admit cards, marks, report cards"],
  ["Fees & payroll", "Fee slips, concessions, late fees, receipts; salary runs with loss of pay and PDF slips"],
  ["Transport & front desk", "Vehicles, routes and stops, driver dashboard, enquiries, visitor register"],
  ["Documents & alerts", "ID and result card designer, 10+ printable documents, 29 notification types"],
];

const DECISIONS = [
  ["The tenant comes from the address, not the login form", "Middleware maps each request's subdomain to an institute. A user who logs in on another institute's domain is rejected with TENANT_MISMATCH. The Android app sends the same signal in a header."],
  ["One permission table, enforced twice", "Rights are stored per role, per page: view, add, edit, delete. The same rows build the menu and guard every API route, so hiding a button is never the only protection."],
  ["Sessions that refresh without logging anyone out", "Short-lived access tokens, with the refresh token in an httpOnly cookie scoped to the auth path. The client refreshes ahead of expiry, and all callers share one in-flight refresh. Password reset uses a hashed OTP that expires in 10 minutes."],
  ["Nothing important is ever really deleted", "Soft delete on 39 core models, audit fields filled in by middleware, transactions for multi-record fee and payroll writes, and AES-256-GCM encryption on bank details."],
];

export default function Atlas({ go }) {
  return (
    <>
      <CaseHero
        go={go}
        tone="violet"
        eyebrow="Case study · Project Atlas · SaaS · Education"
        title={
          <>
            One ERP that runs many schools, <span className="serif">each in its own walled garden</span>
          </>
        }
        lede="A school and college ERP for admissions, attendance, exams, fees, payroll and transport. Every institute gets its own subdomain, branding and private data."
        meta={[
          ["My role", "Full-stack developer, top contributor on web and API"],
          ["Team", "4 developers"],
          ["Timeline", "Jan – Dec 2026"],
          ["Status", "Live with schools and an engineering college"],
        ]}
      />
      <div className="wrap case-body stack-lg">
        <section aria-label="Screens">
          <SecHead eyebrow="Real screens · demo school data" title="What the product looks like" />
          <ScreenGallery items={SCREENS.atlas} />
        </section>

        <div className="split">
          <div>
            <p className="eyebrow">The problem</p>
            <h2>Schools and colleges run on registers, spreadsheets and guesswork</h2>
          </div>
          <div className="prose">
            <p>
              Fees live in one notebook, attendance in another, and salaries in an Excel file nobody trusts. The goal
              was one product that could serve any institute, set up in minutes rather than deployed as a copy per
              customer.
            </p>
            <p>
              The hard part: a school bills by class and month, while an engineering college bills by course, branch
              and semester. Seven roles, from principal to bus driver, each need their own view of the same data, and
              no institute may ever see another&apos;s records.
            </p>
          </div>
        </div>

        <section>
          <SecHead eyebrow="What's in the product" title="18 connected modules" />
          <div className="mods">
            {MODULES.map(([t, d]) => (
              <div key={t}>
                <b>{t}</b>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SecHead eyebrow="Architecture" title="Every request passes the tenant gate first" />
          <Pipeline
            tone="violet"
            label="Request flow: web and Android apps, then institute resolver, then permission check, then modules, then MongoDB scoped by institute"
            nodes={[
              ["Web + Android", "{institute}.domain"],
              ["resolveInstitute", "Host → Institute", "is-violet"],
              ["checkMenuAccess", "JWT + page CRUD rights", "is-violet"],
              ["Modules", "fees · payroll · exams"],
              ["MongoDB Atlas", "scoped by InstituteId", "solid"],
            ]}
            notes={[
              ["Side services", "private S3 with presigned links"],
              ["Jobs", "node-cron: subscriptions, fee dues, session end"],
              ["Deploy", "GitHub Actions → PM2, UAT and production"],
            ]}
          />
        </section>

        <section>
          <SecHead eyebrow="Decisions that mattered" title="How the hard parts were solved" />
          <Decisions items={DECISIONS} tone="violet" />
        </section>

        <div className="tiles">
          <div><b>370</b><span>Vitest files on the web app</span></div>
          <div><b>100%</b><span>per-file coverage gate in CI</span></div>
          <div><b>7</b><span>roles, each with its own dashboard</span></div>
          <div><b>2</b><span>environments, UAT and production</span></div>
        </div>

        <div className="split">
          <div>
            <p className="eyebrow">My part</p>
            <h2>Most commits on both the web app and the API</h2>
            <p style={{ color: "var(--muted)", marginTop: 12 }}>About 1,000 commits over the year, in a team of four.</p>
          </div>
          <ul className="ticks is-violet" style={{ fontSize: 16.5 }}>
            <li>Dashboards for admin, teacher, finance, driver, and student/parent</li>
            <li>The notification system: 29 event types and a live bell</li>
            <li>Academic-session logic, the student activity log and the admission-form redesign</li>
            <li>Attendance reports, staff salary slips and signature management</li>
            <li>The move to private S3 storage, driver assignment, automatic role setup</li>
          </ul>
        </div>

        <NextCase label="Next case study" title="Project Ember: Restaurant POS & QR Ordering" onClick={() => go("ember")} />
      </div>
    </>
  );
}
