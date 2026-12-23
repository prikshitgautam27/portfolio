import { useEffect, useState } from "react";
import { PROJECTS, ROLES } from "../data/profile";
import { LimiterDemo } from "./Demos";

function Video({ m }) {
  const [on, setOn] = useState(false);
  if (on) return <video src={m.src} poster={m.poster} width={m.w} height={m.h} autoPlay muted loop playsInline controls aria-label={m.alt} />;
  return (
    <button className="poster" onClick={() => setOn(true)}>
      <img src={m.poster} width={m.w} height={m.h} alt={m.alt} loading="lazy" decoding="async" />
      <span className="btn gold">Play the demo</span>
    </button>
  );
}

function Media({ m }) {
  if (m.type === "limiter") return <LimiterDemo />;
  if (m.type === "video") return <Video m={m} />;
  if (m.type === "image") return <img className="shot" src={m.src} width={m.w} height={m.h} alt={m.alt} loading="lazy" decoding="async" />;
  if (m.type === "steps") return <ol className="steps">{m.steps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>;
  return (
    <figure className="bars">
      <figcaption>{m.title}</figcaption>
      {m.rows.map(([l, v], i) => <div key={l}><span>{l}</span><b>{v}%</b><i><u className={i === m.rows.length - 1 ? "top" : ""} style={{ width: `${v}%` }} /></i></div>)}
    </figure>
  );
}

function Detail({ p }) {
  return (
    <article className="detail" id="project-detail" aria-label={p.name}>
      <Media m={p.media} />
      <p className="what">{p.line}</p>
      <dl className="facts">{p.facts.map(([n, d]) => <div key={n}><dt>{n}</dt><dd>{d}</dd></div>)}</dl>
      {p.body.map((b) => <p key={b}>{b}</p>)}
      <p className="small">Built with {p.stack.join(", ")}{p.when ? `. ${p.when}.` : "."}</p>
      <div className="links">{p.links.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{l}</a>)}</div>
    </article>
  );
}

export default function Work({ filter, setFilter, open, setOpen }) {
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 900px)").matches);
  useEffect(() => {
    const q = window.matchMedia("(min-width: 900px)"), f = (e) => setWide(e.matches);
    q.addEventListener("change", f); return () => q.removeEventListener("change", f);
  }, []);
  const hit = (p) => !filter || (filter.role ? p.roles.includes(filter.role) : p.stack.includes(filter.skill));
  const list = PROJECTS.filter(hit);
  const cur = list.find((p) => p.id === open) || (wide ? list[0] : null);
  return (
    <section id="work" className="wrap">
      <h2>What are you hiring for?</h2>
      <div className="chips" role="group" aria-label="Filter projects">
        <button className="chip" aria-pressed={!filter} onClick={() => setFilter(null)}>Show everything</button>
        {ROLES.map((r) => <button key={r.id} className="chip" aria-pressed={filter?.role === r.id} onClick={() => setFilter({ role: r.id })}>{r.label}</button>)}
        {filter?.skill && <button className="chip" aria-pressed="true" onClick={() => setFilter(null)}>{filter.skill}, clear</button>}
      </div>
      <p className="count" role="status">{list.length} {list.length === 1 ? "project" : "projects"} to look at</p>
      <div className="work">
        <ul className="index">
          {list.map((p) => {
            const on = cur?.id === p.id;
            return (
              <li key={p.id} className={on ? "on" : ""}>
                <button aria-expanded={on} aria-controls="project-detail" onClick={() => setOpen(on && !wide ? null : p.id)}>{p.name}</button>
                {on && !wide && <Detail p={p} />}
              </li>
            );
          })}
        </ul>
        {wide && <Detail key={cur.id} p={cur} />}
      </div>
    </section>
  );
}
