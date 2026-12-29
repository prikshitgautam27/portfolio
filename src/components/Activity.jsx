import { useEffect, useRef, useState } from "react";

const DAY = 86400000;
const iso = (d) => new Date(d).toISOString().slice(0, 10);
const COLORS = { light: ["#ddd3e2", "#f7a6c4", "#ef5f95", "#c9256a", "#7c0f44"], dark: ["#3f1a30", "#7d2d55", "#c43f7c", "#ff7fb0", "#ffc64a"] };

async function github() {
  const r = await fetch("https://github-contributions-api.jogruber.de/v4/prikshitgautam27?y=last");
  if (!r.ok) throw new Error("github");
  const d = await r.json(), days = {};
  d.contributions.forEach((c) => { days[c.date] = c.count; });
  return { days, line: `${Object.values(days).reduce((a, b) => a + b, 0).toLocaleString("en-GB")} contributions in the last year` };
}
async function leetcode() {
  for (const u of ["https://leetcode-api-faisalshohag.vercel.app/prikshit0033", "https://leetcode-stats.tashif.codes/prikshit0033"]) {
    try {
      const r = await fetch(u); if (!r.ok) continue;
      const d = await r.json();
      const cal = typeof d.submissionCalendar === "string" ? JSON.parse(d.submissionCalendar) : d.submissionCalendar;
      if (!cal) continue;
      const days = {};
      Object.entries(cal).forEach(([t, n]) => { const k = iso(t * 1000); days[k] = (days[k] || 0) + n; });
      return { days, line: d.totalSolved ? `${d.totalSolved} LeetCode problems solved` : "LeetCode activity in the last year" };
    } catch { /* try the next mirror */ }
  }
  throw new Error("leetcode");
}

function Cloth({ data, dark, unit }) {
  const ref = useRef(null);
  const [tip, setTip] = useState("");
  const today = Date.parse(iso(Date.now())), start = today - (52 * 7 + new Date(today).getUTCDay()) * DAY;
  useEffect(() => {
    const cv = ref.current, x = cv.getContext("2d"), S = 28;
    cv.width = 53 * S; cv.height = 7 * S;
    const pal = COLORS[dark ? "dark" : "light"];
    for (let i = 0; start + i * DAY <= today; i++) {
      const n = data.days[iso(start + i * DAY)] || 0;
      const cx = (Math.floor(i / 7) + 0.5) * S, cy = ((i % 7) + 0.5) * S, r = S * 0.46;
      x.fillStyle = pal[n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4];
      x.beginPath(); x.moveTo(cx, cy - r); x.lineTo(cx + r, cy); x.lineTo(cx, cy + r); x.lineTo(cx - r, cy); x.fill();
    }
  }, [data, dark, start, today]);
  const move = (e) => {
    const b = ref.current.getBoundingClientRect();
    const t = start + (Math.floor(((e.clientX - b.left) / b.width) * 53) * 7 + Math.floor(((e.clientY - b.top) / b.height) * 7)) * DAY;
    if (t > today) return setTip("");
    const n = data.days[iso(t)] || 0;
    return setTip(`${n} ${unit}${n === 1 ? "" : "s"} on ${new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" })}`);
  };
  return (
    <>
      <div className="cloth"><canvas ref={ref} onPointerMove={move} onPointerLeave={() => setTip("")} role="img" aria-label={data.line} /></div>
      <p className="small tip">{tip || "Each diamond is one day. Point at one to read it."}</p>
    </>
  );
}

export default function Activity({ dark }) {
  const ref = useRef(null);
  const [d, setD] = useState({});
  useEffect(() => {
    let live = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      [["gh", github], ["lc", leetcode]].forEach(([k, f]) => f().catch(() => "failed").then((r) => live && setD((o) => ({ ...o, [k]: r }))));
    }, { rootMargin: "600px" });
    io.observe(ref.current);
    return () => { live = false; io.disconnect(); };
  }, []);
  const row = (k, name, unit, href) => (
    <div className="activity" key={k}>
      <h3><a href={href} target="_blank" rel="noopener noreferrer">{d[k]?.line || name}</a></h3>
      {d[k] === "failed" ? <p className="small">{name} data didn't load. The profile link above has the latest.</p>
        : d[k] ? <Cloth data={d[k]} dark={dark} unit={unit} /> : <div className="cloth wait" />}
    </div>
  );
  return (
    <section id="activity" className="wrap" ref={ref}>
      <h2>A year of showing up</h2>
      {row("gh", "GitHub", "contribution", "https://github.com/prikshitgautam27")}
      {row("lc", "LeetCode", "submission", "https://leetcode.com/u/prikshit0033/")}
    </section>
  );
}
