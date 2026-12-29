import { useEffect, useRef, useState } from "react";
import { createLimiter, anySuccess, attemptsNeeded, chanceOfAI } from "../lib/demos";
import { WORDS } from "../data/profile";

const KINDS = [
  ["token", "Token bucket", "Tokens refill at one per second. Each request costs one."],
  ["fixed", "Fixed window", "The count resets every 10 seconds, so a burst either side of the reset gets double through."],
  ["sliding", "Sliding window", "Blends this window with the last one, which closes that gap."],
];

export function LimiterDemo() {
  const [kind, setKind] = useState("token");
  const [log, setLog] = useState([]);
  const [left, setLeft] = useState(10);
  const lim = useRef(null);
  if (!lim.current) lim.current = createLimiter("token");
  const now = () => performance.now() / 1000;

  // Only ticks while there is something to refill.
  useEffect(() => {
    if (left >= 10) return undefined;
    const id = setInterval(() => setLeft(lim.current.left(now())), 250);
    return () => clearInterval(id);
  }, [left, kind]);

  const pick = (k) => { lim.current = createLimiter(k); setKind(k); setLog([]); setLeft(10); };
  const send = (n) => {
    const out = Array.from({ length: n }, () => lim.current.allow(now()));
    setLog((l) => [...l, ...out].slice(-48));
    setLeft(lim.current.left(now()));
  };
  const ok = log.filter(Boolean).length;
  return (
    <div className="demo">
      <div className="chips" role="group" aria-label="Algorithm">
        {KINDS.map(([k, l]) => <button key={k} className="chip" aria-pressed={k === kind} onClick={() => pick(k)}>{l}</button>)}
      </div>
      <p>{KINDS.find((k) => k[0] === kind)[2]} The limit is 10 requests per 10 seconds.</p>
      <div className="tokens" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < left ? "on" : ""} />)}</div>
      <div className="actions">
        <button className="btn ink" onClick={() => send(1)}>Send a request</button>
        <button className="btn line" onClick={() => send(12)}>Send 12 at once</button>
      </div>
      <div className="log" aria-hidden="true">{log.map((a, i) => <i key={i} className={a ? "yes" : "no"} />)}</div>
      <p role="status">{log.length ? `${ok} allowed, ${log.length - ok} refused. ${left} available now.` : "Nothing sent yet."}</p>
      <p className="small">This runs in your browser with the same rules as the C++ version.</p>
    </div>
  );
}

export function AttemptsDemo() {
  const [p, setP] = useState(16);
  const [t, setT] = useState(90);
  const n = attemptsNeeded(p / 100, t / 100);
  const max = Math.max(8, Math.ceil(n * 1.35));
  const X = (i) => 44 + (i / max) * 506, Y = (v) => 210 - v * 190;
  const pts = Array.from({ length: 61 }, (_, i) => { const q = (i / 60) * max; return `${X(q).toFixed(1)},${Y(anySuccess(p / 100, q)).toFixed(1)}`; }).join(" ");
  return (
    <div className="demo">
      <h3>How many tries until one works?</h3>
      <p>One copy of a model fixes the bug {p}% of the time. Run several copies at once and you only need one to succeed.</p>
      <div className="sliders">
        <label>Chance per try <b>{p}%</b><input type="range" min="2" max="80" value={p} onChange={(e) => setP(+e.target.value)} /></label>
        <label>How sure you want to be <b>{t}%</b><input type="range" min="50" max="99" value={t} onChange={(e) => setT(+e.target.value)} /></label>
      </div>
      <svg viewBox="0 0 560 240" role="img" aria-label={`${n} tries give at least a ${t}% chance of one success`}>
        <path d="M44 20V210H550" className="axis" />
        <text x="38" y="26" textAnchor="end">100%</text><text x="38" y="214" textAnchor="end">0</text>
        <text x="550" y="232" textAnchor="end">{max} tries</text>
        <path d={`M44 ${Y(t / 100)}H550`} className="goal" />
        <polyline points={pts} className="curve" />
        <rect x="-8" y="-8" width="16" height="16" transform={`translate(${X(n)} ${Y(anySuccess(p / 100, n))}) rotate(45)`} className="mark" />
      </svg>
      <p className="answer" role="status"><b>{n} {n === 1 ? "try" : "tries"}</b> gives a {(anySuccess(p / 100, n) * 100).toFixed(1)}% chance.</p>
    </div>
  );
}

export function WordsDemo() {
  const [on, setOn] = useState([]);
  const pct = chanceOfAI(WORDS.filter(([w]) => on.includes(w))) * 100;
  const label = pct > 99.9 ? "over 99.9" : pct.toFixed(pct > 99 ? 1 : 0);
  return (
    <div className="demo">
      <h3>Did a person or an AI write it?</h3>
      <p>Pick the words you see in an answer. The odds start even and move with each one.</p>
      <div className="chips" role="group" aria-label="Words in the text">
        {WORDS.map(([w]) => <button key={w} className="chip" aria-pressed={on.includes(w)} onClick={() => setOn(on.includes(w) ? on.filter((x) => x !== w) : [...on, w])}>{w}</button>)}
      </div>
      <div className="odds" aria-hidden="true"><i style={{ transform: `scaleX(${pct / 100})` }} /></div>
      <p className="answer" role="status"><b>{label}%</b> likely to be AI-written.</p>
      <p className="small">Word rates come from 1,000 AI and 1,000 human answers to simple “explain it to me” questions. This treats words as independent, so it overstates certainty.</p>
    </div>
  );
}
