import { useEffect, useRef } from "react";

// The hero's live system: requests from institutes (violet) and restaurant tables (ember)
// travel into one tenant-isolated core. Static frame when Reduce Motion is on.
const V = [172, 156, 255];
const E = [255, 162, 115];
const F = [236, 238, 243];
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const NODES = 18;

export default function SystemCanvas({ active }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const host = cv.parentElement;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let W = 0;
    let H = 0;
    let running = false;
    let visible = true;
    let raf = 0;
    let last = 0;
    let rot = 0;
    let acc = 0;
    let nodes = [];
    let stars = [];
    const packets = [];
    const pulses = [];
    const m = { x: -9999, y: -9999, tx: 0, ty: 0, px: 0, py: 0 };

    const wide = () => W > 860;
    const core = () => (wide() ? { x: W * 0.77, y: H * 0.48 } : { x: W * 0.5, y: H * 0.3 });
    const radius = () => {
      const r = wide() ? Math.min(W * 0.19, H * 0.38) : Math.min(W * 0.4, H * 0.22);
      return { rx: r * 1.3, ry: r };
    };
    const build = () => {
      nodes = Array.from({ length: NODES }, (_, i) => ({
        a: (i / NODES) * Math.PI * 2 + (Math.random() - 0.5) * 0.18,
        c: i % 2 ? E : V,
        rj: 0.78 + Math.random() * 0.42,
        s: 1.8 + Math.random() * 2.2,
        g: 0,
        ph: Math.random() * 6.28,
      }));
      stars = Array.from({ length: Math.round((W * H) / 7000) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        z: Math.random(),
        ph: Math.random() * 6.28,
      }));
    };
    const pos = (nd, c, r) => {
      const a = nd.a + rot;
      return {
        x: c.x + Math.cos(a) * r.rx * nd.rj + m.px * nd.rj * 1.4,
        y: c.y + Math.sin(a) * r.ry * nd.rj + m.py * nd.rj * 1.4,
      };
    };
    const ctl = (p, c) => {
      const dx = c.x - p.x;
      const dy = c.y - p.y;
      return { x: (p.x + c.x) / 2 - dy * 0.22, y: (p.y + c.y) / 2 + dx * 0.22 };
    };
    const qb = (p, k, c, t) => {
      const u = 1 - t;
      return { x: u * u * p.x + 2 * u * t * k.x + t * t * c.x, y: u * u * p.y + 2 * u * t * k.y + t * t * c.y };
    };
    const spawn = (i, back, t = 0) => packets.push({ i, t, sp: 0.42 + Math.random() * 0.38, back });

    const step = (dt) => {
      rot += dt * 0.03;
      m.px += (m.tx - m.px) * 0.06;
      m.py += (m.ty - m.py) * 0.06;
      acc += dt;
      while (acc > 0.09) {
        acc -= 0.09;
        spawn(Math.floor(Math.random() * NODES), Math.random() < 0.28);
      }
      const c = core();
      const r = radius();
      nodes.forEach((nd, i) => {
        const p = pos(nd, c, r);
        if (Math.hypot(p.x - m.x, p.y - m.y) < 140) {
          nd.g = Math.min(1, nd.g + dt * 4);
          if (Math.random() < dt * 3) spawn(i, false);
        } else nd.g = Math.max(0, nd.g - dt * 1.2);
      });
      for (let k = packets.length - 1; k >= 0; k--) {
        const pk = packets[k];
        pk.t += dt * pk.sp;
        if (pk.t >= 1) {
          if (!pk.back) pulses.push({ r: 0, a: 0.5, c: nodes[pk.i].c });
          else nodes[pk.i].g = Math.max(nodes[pk.i].g, 0.7);
          packets.splice(k, 1);
        }
      }
      for (let q = pulses.length - 1; q >= 0; q--) {
        pulses[q].r += dt * 90;
        pulses[q].a -= dt * 0.7;
        if (pulses[q].a <= 0) pulses.splice(q, 1);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const c = core();
      const r = radius();
      const t = performance.now() / 1000;
      for (const st of stars) {
        ctx.fillStyle = rgba(F, 0.08 + 0.18 * st.z * (0.6 + 0.4 * Math.sin(t * 1.3 + st.ph)));
        ctx.fillRect(st.x + m.px * st.z * 0.8, st.y + m.py * st.z * 0.8, 1.2, 1.2);
      }
      ctx.strokeStyle = rgba(F, 0.05);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(c.x + m.px, c.y + m.py, r.rx, r.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(c.x + m.px * 0.6, c.y + m.py * 0.6, r.rx * 0.55, r.ry * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();

      const P = nodes.map((nd) => pos(nd, c, r));
      nodes.forEach((nd, i) => {
        const k = ctl(P[i], c);
        ctx.strokeStyle = rgba(nd.c, 0.07 + nd.g * 0.25);
        ctx.beginPath();
        ctx.moveTo(P[i].x, P[i].y);
        ctx.quadraticCurveTo(k.x, k.y, c.x, c.y);
        ctx.stroke();
      });

      ctx.globalCompositeOperation = "lighter";
      for (const pk of packets) {
        const a = P[pk.i];
        const kk = ctl(a, c);
        const col = pk.back ? F : nodes[pk.i].c;
        for (let tr = 0; tr < 7; tr++) {
          const tt = pk.t - tr * 0.018;
          if (tt < 0) break;
          const pt = qb(a, kk, c, pk.back ? 1 - tt : tt);
          ctx.fillStyle = rgba(col, (1 - tr / 7) * 0.85);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, Math.max(0.6, 2.4 - tr * 0.28), 0, Math.PI * 2);
          ctx.fill();
        }
        const hp = qb(a, kk, c, pk.back ? 1 - pk.t : pk.t);
        const gr = ctx.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, 12);
        gr.addColorStop(0, rgba(col, 0.35));
        gr.addColorStop(1, rgba(col, 0));
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, 12, 0, Math.PI * 2);
        ctx.fill();
      }
      nodes.forEach((nd, i) => {
        const q = P[i];
        const tw = 0.55 + 0.45 * Math.sin(t * 1.6 + nd.ph);
        const rad = 16 + nd.g * 18;
        const hg = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad);
        hg.addColorStop(0, rgba(nd.c, 0.22 + nd.g * 0.4));
        hg.addColorStop(1, rgba(nd.c, 0));
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(q.x, q.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = rgba(nd.c, 0.6 + 0.4 * tw);
        ctx.beginPath();
        ctx.arc(q.x, q.y, nd.s + nd.g * 1.6, 0, Math.PI * 2);
        ctx.fill();
      });
      for (const pl of pulses) {
        ctx.strokeStyle = rgba(pl.c, pl.a);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 26 + pl.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      const cg = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 90);
      cg.addColorStop(0, rgba(F, 0.32));
      cg.addColorStop(0.25, rgba(V, 0.16));
      cg.addColorStop(1, rgba(V, 0));
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 90, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      ctx.lineWidth = 1.4;
      for (let ring = 0; ring < 3; ring++) {
        const rr = 22 + ring * 11;
        const sp = (ring % 2 ? -1 : 1) * (0.4 + ring * 0.25) * t;
        ctx.strokeStyle = rgba(ring === 1 ? E : V, 0.55 - ring * 0.12);
        for (let seg = 0; seg < 3; seg++) {
          ctx.beginPath();
          ctx.arc(c.x, c.y, rr, sp + seg * 2.094, sp + seg * 2.094 + 1.2);
          ctx.stroke();
        }
      }
      ctx.fillStyle = rgba(F, 0.95);
      ctx.beginPath();
      ctx.arc(c.x, c.y, 6, 0, Math.PI * 2);
      ctx.fill();
      if (wide()) {
        ctx.font = '500 11px "Geist Mono", ui-monospace, monospace';
        ctx.fillStyle = rgba(F, 0.55);
        ctx.textAlign = "center";
        ctx.fillText("CORE API · TENANT-ISOLATED", c.x, c.y + r.ry * 0.55 + 34);
      }
    };

    const size = () => {
      const rect = host.getBoundingClientRect();
      if (!rect.width) return;
      W = rect.width;
      H = rect.height;
      const d = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * d);
      cv.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      build();
      draw();
    };
    const loop = (ts) => {
      if (!running) return;
      const dt = Math.min(0.05, (ts - (last || ts)) / 1000);
      last = ts;
      step(dt);
      draw();
      raf = requestAnimationFrame(loop);
    };
    const update = () => {
      const should = active && visible && !reduce.matches && !document.hidden;
      if (should && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };
    const onMove = (e) => {
      const rect = host.getBoundingClientRect();
      m.x = e.clientX - rect.left;
      m.y = e.clientY - rect.top;
      m.tx = (-(m.x - W / 2) / W) * 26;
      m.ty = (-(m.y - H / 2) / H) * 20;
    };
    const onLeave = () => {
      m.x = m.y = -9999;
      m.tx = m.ty = 0;
    };

    size();
    for (let i = 0; i < 26; i++) spawn(Math.floor(Math.random() * NODES), Math.random() < 0.3, Math.random() * 0.95);
    draw();
    update();

    const ro = new ResizeObserver(size);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(host);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", update);
    reduce.addEventListener?.("change", update);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener?.("change", update);
    };
  }, [active]);

  return <canvas ref={ref} aria-hidden="true" />;
}
