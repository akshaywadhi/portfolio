import { PROFILE } from "../data/site";
import { SecHead } from "./CaseParts";

export default function About() {
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">About</p>
        <h1 className="view-title" tabIndex={-1}>
          I like software that <span className="serif">other people depend on</span>.
        </h1>
      </div>
      <div className="wrap stack-lg" style={{ paddingBottom: "var(--sec-y)" }}>
        <div className="about-grid">
          {/* Replace the monogram with a real headshot: put an <img> inside .portrait. */}
          <div className="portrait">
            <span className="ini" aria-hidden="true">aw</span>
          </div>
          <div className="prose" style={{ fontSize: 18 }}>
            <p>
              I&apos;m Akshay, a full-stack engineer from Wardha, Maharashtra. I build multi-tenant SaaS products end to
              end: the data model, the API, the interface, the tests and the deploy.
            </p>
            <p>
              Right now I&apos;m a software developer at a SaaS product company. I&apos;m the top contributor to its school
              and college ERP and the lead developer of its restaurant platform. Before that I taught the MERN stack to
              more than 150 students, which made me good at explaining technical decisions in plain words.
            </p>
            <p>
              I work test-first and use AI seriously. I run Claude Code agents for parallel QA passes and code reviews,
              then hold the result to coverage gates. One sweep covered 17 admin modules and fixed 30+ defects, each
              with a regression test.
            </p>
            <div className="cta-row" style={{ marginTop: 8 }}>
              <a className="btn btn-primary" href={PROFILE.cvUrl} target="_blank" rel="noreferrer">Résumé (PDF) ↗</a>
              <a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a className="btn btn-ghost" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </div>

        <section>
          <SecHead eyebrow="Experience" title="Where I've worked" />
          <div className="timeline">
            <div className="tl">
              <span className="when">Jan 2026 – now</span>
              <div>
                <h3>Software Developer (Intern)</h3>
                <p className="org">SaaS product company · India</p>
                <ul>
                  <li>Lead developer of Project Ember, a restaurant POS and QR-ordering platform: 3 repositories, 2,900+ tests</li>
                  <li>Top contributor to Project Atlas, a school and college ERP, in a team of four</li>
                  <li>RBAC enforced in both the UI and the API; Claude Code QA workflows across 17 modules</li>
                </ul>
              </div>
            </div>
            <div className="tl">
              <span className="when">Jan – Jun 2025</span>
              <div>
                <h3>MERN Stack Trainer</h3>
                <p className="org">Freelance</p>
                <ul>
                  <li>Trained 150+ students through a project-based curriculum, with weekly code reviews and debugging sessions</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <SecHead eyebrow="Education" title="Learning path" />
          <div className="timeline">
            <div className="tl">
              <span className="when">2023 – 2024</span>
              <div>
                <h3>MERN Stack Development Certification</h3>
                <p className="org">Cosmos Digital · Wardha</p>
              </div>
            </div>
            <div className="tl">
              <span className="when">2019 – 2022</span>
              <div>
                <h3>B.Com in Computer Applications</h3>
                <p className="org">RTMNU · Nagpur</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
