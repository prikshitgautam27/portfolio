import { useEffect, useRef } from "react";

// One canvas of embroidery-like stitches that rearrange into different pictures.
// It draws only while something is moving and the canvas is on screen, so scrolling stays free.
const C = { gold: "#ffb81c", pink: "#ff5c93", white: "#fff3f8", leaf: "#3fcf97", dim: "#74304f" };

function namePoints(w, h, n) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true });
  const lines = ["PRIKSHIT", "GAUTAM"];
  const font = (s) => `900 ${s}px "Anybody Variable", sans-serif`;
  x.font = font(100);
  const widest = Math.max(...lines.map((l) => x.measureText(l).width));
  const left = Math.max(20, (w - 1240) / 2);
  const size = Math.min(((w - left * 2) * 100) / widest, (h * 0.86) / 1.72);
  x.font = font(size); x.textBaseline = "alphabetic";
  const lead = size * 0.9, top = (h - lead * 2) / 2 + size * 0.8;
  lines.forEach((l, i) => x.fillText(l, left, top + i * lead));
  // Beside the name, if there is room, one large phulkari diamond.
  const free = w - left - (left + (widest * size) / 100), R = Math.min(h * 0.44, free / 2 - 20);
  const ox = w - left - R, oy = h / 2;
  if (R > 60) for (let ring = 0; ring < 9; ring++) if (ring !== 2 && ring !== 5) {
    const r = R * (1 - ring / 9), t = R / 9 * 0.74;
    x.beginPath(); x.moveTo(ox, oy - r); x.lineTo(ox + r, oy); x.lineTo(ox, oy + r); x.lineTo(ox - r, oy); x.closePath();
    x.lineWidth = t; x.stroke();
  }
  const d = x.getImageData(0, 0, w, h).data;
  let step = 5, pts = [];
  for (; step < 24; step += 0.5) {
    pts = [];
    for (let gy = 0; gy * step < h; gy++) for (let gx = 0; gx * step < w; gx++) {
      const px = gx * step, py = gy * step;
      if (d[((py | 0) * w + (px | 0)) * 4 + 3] > 120) {
        const m = (Math.abs((gx % 10) - 5) + Math.abs((gy % 10) - 5)) % 10;
        const k = R > 60 && px > ox - R - step ? Math.floor(((Math.abs(px - ox) + Math.abs(py - oy)) / R) * 9) % 3 : -1;
        pts.push([px, py, step * 0.8, k === 0 ? C.white : k === 1 ? C.pink : k === 2 ? C.gold : m < 2 ? C.pink : m === 5 ? C.white : C.gold]);
      }
    }
    if (pts.length <= n) break;
  }
  return pts;
}

function latencyPoints(w, h, n) {
  const pts = [], cols = Math.floor(w / (w < 700 ? 9 : 13)), step = w / cols;
  for (let i = 0; i < cols; i++) {
    const saw = 1 - (i % 9) / 9, wob = 0.5 + 0.5 * Math.sin(i * 0.33);
    const v = (0.14 + 0.5 * saw * (0.55 + 0.45 * wob) + 0.12 * Math.random()) * h;
    const forecast = i > cols * 0.72;
    for (let y = 0; y < v; y += step) pts.push([i * step + step / 2, h * 0.92 - y, step * (forecast ? 0.62 : 0.8), y + step >= v ? C.white : forecast ? C.pink : C.gold]);
  }
  return fit(pts, n);
}

function cityPoints(w, h, n) {
  const pts = [], cols = w < 700 ? 34 : 88, s = w / cols;
  let x = 0;
  while (x < cols) {
    const bw = 2 + Math.floor(Math.random() * 4), floors = 3 + Math.floor(Math.random() * ((h * 0.74) / s - 3)), lit = Math.random() < 0.35 ? 0.15 : 0.7;
    for (let b = 0; b < bw && x + b < cols; b++) for (let f = 0; f < floors; f++) pts.push([(x + b + 0.5) * s, h - (f + 1) * s, s * 0.74, Math.random() < lit ? (Math.random() < 0.2 ? C.pink : C.gold) : C.dim]);
    x += bw + 1;
  }
  const r = h * 0.09, mx = w * 0.84, my = h * 0.15;
  for (let a = -r; a <= r; a += s * 0.7) for (let b = -r; b <= r; b += s * 0.7) if (a * a + b * b < r * r) pts.push([mx + a, my + b, s * 0.66, C.white]);
  return fit(pts, n);
}

function planetPoints(w, h, n) {
  const pts = [], R = Math.min(h * 0.33, w * 0.24), s = R / 11, cx = w * 0.5, cy = h * 0.37, px = cx + R * 0.32, py = cy + R * 0.12, pr = R * 0.24;
  for (let a = -R; a <= R; a += s) for (let b = -R; b <= R; b += s) {
    const d = Math.hypot(a, b); if (d > R) continue;
    if (Math.hypot(cx + a - px, cy + b - py) < pr) continue;
    pts.push([cx + a, cy + b, s * 0.82, d > R * 0.82 ? C.pink : C.gold]);
  }
  for (let t = 0; t < 46; t++) { const q = (t / 46) * Math.PI * 2; pts.push([px + Math.cos(q) * pr * 0.8, py + Math.sin(q) * pr * 0.8, s * 0.42, C.leaf]); }
  const m = Math.floor(w / 9);
  for (let i = 0; i < m; i++) {
    const u = i / m, e = Math.min(1, Math.max(0, (0.085 - Math.abs(u - 0.5)) / 0.025));
    pts.push([u * w, h * (0.8 + 0.12 * e) + (Math.random() - 0.5) * 4, 5, C.white]);
  }
  return fit(pts, n);
}

function fit(pts, n) {
  if (pts.length <= n) return pts;
  const keep = n / pts.length; let acc = 0;
  return pts.filter(() => { acc += keep; if (acc >= 1) { acc -= 1; return true; } return false; });
}

const SHAPES = { name: namePoints, latency: latencyPoints, city: cityPoints, planet: planetPoints };

export default function StitchField({ shape, seed }) {
  const ref = useRef(null), api = useRef(null);

  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    if (!ctx) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let P = [], w = 0, h = 0, raf = 0, visible = true, mouse = null, current = "name", dead = false;

    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      const k = cv.width / w, r = Math.SQRT1_2;
      ctx.setTransform(k * r, k * r, -k * r, k * r, 0, 0); // 45 degrees, so squares become diamonds
      let col = "";
      for (const p of P) {
        if (p.s < 0.3) continue;
        if (p.c !== col) { col = p.c; ctx.fillStyle = col; }
        const u = (p.x + p.y) * r, v = (p.y - p.x) * r, s = p.s * 0.86;
        ctx.fillRect(u - s / 2, v - s / 2, s, s);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    const tick = () => {
      raf = 0;
      let busy = false;
      for (const p of P) {
        let ax = (p.tx - p.x) * p.k, ay = (p.ty - p.y) * p.k;
        if (mouse) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, q = dx * dx + dy * dy;
          if (q < 9000) { const f = (1 - q / 9000) * 3.4, l = Math.sqrt(q) || 1; ax += (dx / l) * f; ay += (dy / l) * f; }
        }
        p.vx = (p.vx + ax) * 0.8; p.vy = (p.vy + ay) * 0.8;
        p.x += p.vx; p.y += p.vy; p.s += (p.ts - p.s) * 0.12;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.04 || Math.abs(p.ts - p.s) > 0.05) busy = true;
      }
      draw();
      if (busy) wake();
    };
    const wake = () => { if (!raf && visible && !dead) raf = requestAnimationFrame(tick); };

    const aim = (jump) => {
      const n = w < 700 ? 1000 : 2800, t = SHAPES[current](w, h, n);
      while (P.length < n) P.push({ x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0, s: 0, ts: 0, c: C.gold, k: 0.02 + Math.random() * 0.03 });
      P.length = n;
      // Same-colour stitches sit together, which keeps canvas state changes low.
      t.sort((a, b) => (a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0));
      P.forEach((p, i) => {
        const q = t[i];
        if (q) { [p.tx, p.ty, p.ts, p.c] = q; } else { p.tx = p.x; p.ty = p.y; p.ts = 0; }
        if (jump) { p.x = p.tx; p.y = p.ty; p.s = p.ts; p.vx = p.vy = 0; }
      });
      if (jump) draw(); else wake();
    };

    const size = () => {
      const b = cv.getBoundingClientRect();
      if (!b.width || (Math.round(b.width) === w && Math.round(b.height) === h)) return;
      const first = !w;
      w = Math.round(b.width); h = Math.round(b.height);
      const k = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      aim(still.matches || !first);
    };

    const move = (e) => { if (still.matches) return; const b = cv.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top }; wake(); };
    const leave = () => { mouse = null; wake(); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
    const ro = new ResizeObserver(size);
    const start = () => { if (dead) return; ro.observe(cv); io.observe(cv); };
    // The name is drawn in the display face, so wait for it (but never for long).
    Promise.race([document.fonts ? document.fonts.load('900 80px "Anybody Variable"', "PRIKSHIT") : null, new Promise((r) => setTimeout(r, 1200))]).then(start, start);
    cv.addEventListener("pointermove", move, { passive: true });
    cv.addEventListener("pointerleave", leave);
    cv.addEventListener("pointercancel", leave);
    api.current = (s) => { current = s; if (w) aim(still.matches); };
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerleave", leave); cv.removeEventListener("pointercancel", leave); };
  }, []);

  useEffect(() => { if (api.current) api.current(shape); }, [shape, seed]);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
