export function CaseHero({ tone, eyebrow, title, lede, meta, go }) {
  return (
    <div className={`case-hero is-${tone}`}>
      <div className="wrap">
        <button className="back" type="button" onClick={() => go("work")}>
          ← All work
        </button>
        <p className={`eyebrow ${tone === "violet" ? "v" : "e"}`}>{eyebrow}</p>
        <h1 className="view-title" tabIndex={-1}>
          {title}
        </h1>
        <p className="lede">{lede}</p>
        <dl className="meta">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function SecHead({ eyebrow, title }) {
  return (
    <div className="sec-head sm">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

export function Pipeline({ label, nodes, notes, tone }) {
  return (
    <div className="pipe-box">
      <div className="pipe" role="img" aria-label={label}>
        {nodes.map(([title, sub, kind], i) => (
          <div key={title} style={{ display: "contents" }}>
            {i > 0 && <span className={`conn${tone === "ember" ? " is-ember" : ""}`} />}
            <div className={`node${kind ? ` ${kind}` : ""}`}>
              <b>{title}</b>
              <span>{sub}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="pipe-note">
        {notes.map(([k, v]) => (
          <span key={k}>
            <b>{k}</b> {v}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Decisions({ items, tone }) {
  return (
    <div className="decisions">
      {items.map(([title, body], i) => (
        <div className="decision" key={title}>
          <span className={`n ${tone === "violet" ? "v" : "e"}`}>{String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
    </div>
  );
}

export function NextCase({ label, title, onClick }) {
  return (
    <button className="next" type="button" onClick={onClick}>
      <span>
        <span className="eyebrow">{label}</span>
        <b>{title} →</b>
      </span>
    </button>
  );
}
