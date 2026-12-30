// Showcase build only: the previous site, recreated from its source, with audit pins.
const Pin = ({ n, onPin, style }) => (
  <button className="pin" type="button" aria-label={`Audit note ${n}`} onClick={() => onPin(n)} style={style}>
    {n}
  </button>
);

const BARS = [
  ["JavaScript", 90],
  ["TypeScript", 75],
  ["HTML/CSS", 90],
  ["SQL (MySQL)", 70],
];

export default function Before({ onPin }) {
  return (
    <div className="old">
      <div className="old-banner">Before: your current site, recreated from its source. Tap a numbered pin to see what changed.</div>
      <div className="wrap" style={{ maxWidth: 1140 }}>
        <div className="old-nav">
          <span style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#a993fe,#8750f7 45%,#6b3fd4)", display: "grid", placeItems: "center", fontWeight: 800 }}>A</span>
          <div className="l">
            <span className="a">Home</span><span>About</span><span>Skills</span><span>Projects</span><span>Experience</span><span>Education</span><span>Contact</span>
            <Pin n={1} onPin={onPin} />
          </div>
        </div>

        <div className="old-hero">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ fontSize: 12.5, padding: "5px 13px", borderRadius: "2rem", border: "1px solid rgba(135,80,247,.22)", background: "rgba(14,12,32,.72)", color: "#86efac" }}>● Open to opportunities</span>
              <span style={{ fontSize: 12.5, padding: "5px 13px", borderRadius: "2rem", border: "1px solid rgba(135,80,247,.22)", color: "#9494b8" }}>Wardha, Maharashtra</span>
              <Pin n={2} onPin={onPin} />
            </div>
            <p style={{ color: "#9494b8", fontWeight: 500 }}>Hi, I&apos;m</p>
            <h2 style={{ fontSize: "clamp(2.4rem,5.5vw,3.5rem)", fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1.05, background: "linear-gradient(135deg,#f0ebff,#c4b5fd 40%,#8750f7)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Akshay Wadhi</h2>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <p style={{ fontSize: "clamp(1.35rem,3.5vw,2rem)", fontWeight: 700, color: "#a78bfa" }}>Full Stack Developer|</p>
              <Pin n={3} onPin={onPin} />
            </div>
            <p style={{ color: "#9494b8", maxWidth: 520 }}>I build secure, scalable SaaS platforms — multi-tenant systems, RBAC, REST APIs, and data-driven dashboards.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <span className="obtn">View Work →</span>
              <span className="obtn o">Resume</span>
            </div>
          </div>
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <img
              src="assets/img/hero-akshay.webp"
              alt="The current hero image: a 3D cartoon-style avatar of a smiling bearded man in a red checked shirt at a desk with a code monitor"
              width={420}
              height={440}
              style={{ width: 420, maxWidth: "100%", height: "auto", aspectRatio: "420 / 440", objectFit: "cover", borderRadius: 28, border: "1px solid rgba(167,139,250,.5)", boxShadow: "0 0 48px rgba(135,80,247,.25)" }}
            />
            <Pin n={4} onPin={onPin} style={{ position: "absolute", top: -10, right: "10%" }} />
          </div>
        </div>

        <div className="ogrid" style={{ padding: "24px 0" }}>
          {[["2+", "Years Building"], ["150+", "Students Mentored"], ["10+", "Modules Shipped"], ["1", "Production SaaS"]].map(([v, l], i) => (
            <div className="ocard" key={l} style={{ position: "relative" }}>
              <p style={{ fontSize: 30, fontWeight: 800 }}>{v}</p>
              <p style={{ color: "#9494b8", fontSize: 14 }}>{l}</p>
              {i === 3 && <Pin n={5} onPin={onPin} style={{ position: "absolute", top: 12, right: 12 }} />}
            </div>
          ))}
        </div>

        <div style={{ padding: "40px 0", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div><span className="olabel">SKILLS</span><h3 className="oh2">Technical stack</h3></div>
            <Pin n={6} onPin={onPin} />
          </div>
          <div className="ocard" style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 560 }}>
            {BARS.map(([s, p]) => (
              <div key={s}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}><span>{s}</span><span style={{ color: "#9494b8" }}>{p}%</span></div>
                <div className="bar"><i style={{ width: `${p}%` }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: "40px 0", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div><span className="olabel">WORK</span><h3 className="oh2">Featured projects</h3></div>
            <Pin n={7} onPin={onPin} />
          </div>
          <div className="ogrid">
            <div className="ocard"><h4 style={{ margin: "0 0 8px", fontSize: 18 }}>Institute Management System</h4><p style={{ color: "#9494b8", fontSize: 14 }}>Production multi-tenant SaaS for schools and colleges — admission, fees, payroll, attendance, and role-based analytics with live exports.</p></div>
            <div className="ocard"><h4 style={{ margin: "0 0 8px", fontSize: 18 }}>Portfolio Website</h4><p style={{ color: "#9494b8", fontSize: 14 }}>High-performance developer portfolio with bento layout, scroll-driven UI, and optimized React architecture.</p></div>
          </div>
        </div>

        <div className="ocard" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap", margin: "24px 0", background: "linear-gradient(135deg,rgba(135,80,247,.25),rgba(14,12,32,.9))" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div><h4 style={{ margin: 0, fontSize: 22 }}>Let&apos;s build something impactful</h4><p style={{ color: "#9494b8", marginTop: 4 }}>Open to full-time roles, internships, and freelance MERN projects.</p></div>
            <Pin n={8} onPin={onPin} />
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><span className="obtn">Get in Touch</span><span className="obtn o">Download Resume</span></div>
        </div>
      </div>
    </div>
  );
}
